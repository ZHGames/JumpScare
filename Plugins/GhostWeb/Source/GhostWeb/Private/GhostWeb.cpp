#include "Modules/ModuleManager.h"
#if PLATFORM_WASM
#include "Engine/Engine.h"
#include "Engine/World.h"
#include "EngineUtils.h"
#include "GameFramework/Actor.h"
#include "Tickable.h"
#include "Blueprint/UserWidget.h"
#include "Blueprint/WidgetTree.h"
#include "Components/TextBlock.h"
#include "UObject/UObjectIterator.h"
#include "UObject/UnrealType.h"
#include <emscripten.h>

class FGhostBrowserVideo final : public FTickableGameObject
{
    TWeakObjectPtr<AActor> Manager;
    TWeakObjectPtr<UWorld> LastWorld;
    double NextSearch = 0;
    int32 LastState = -1;
    int32 IsAndroid = -1;
    double NextPromptCheck = 0;
public:
    virtual TStatId GetStatId() const override { RETURN_QUICK_DECLARE_CYCLE_STAT(FGhostBrowserVideo, STATGROUP_Tickables); }
    virtual bool IsTickableInEditor() const override { return false; }
    virtual bool IsTickableWhenPaused() const override { return true; }
    virtual void Tick(float DeltaTime) override
    {
        if (IsAndroid < 0)
        {
            IsAndroid = MAIN_THREAD_EM_ASM_INT({
                return /Android/i.test(navigator.userAgent) || new URLSearchParams(location.search).get('android') === '1' ? 1 : 0;
            });
        }
        if (IsAndroid && FPlatformTime::Seconds() >= NextPromptCheck)
        {
            NextPromptCheck = FPlatformTime::Seconds() + 0.2;
            for (TObjectIterator<UUserWidget> It; It; ++It)
            {
                if (It->GetClass()->GetFName() != TEXT("WBP_InteractPrompt_C") || !It->WidgetTree) continue;
                TArray<UWidget*> Widgets;
                It->WidgetTree->GetAllWidgets(Widgets);
                for (UWidget* Widget : Widgets)
                    if (UTextBlock* Label = Cast<UTextBlock>(Widget))
                    {
                        const FText Hint = FText::FromString(TEXT("Tap Interact to open the door"));
                        if (!Label->GetText().EqualTo(Hint)) Label->SetText(Hint);
                    }
            }
        }
        UWorld* World = nullptr;
        if (GEngine) for (const FWorldContext& Context : GEngine->GetWorldContexts())
            if (Context.WorldType == EWorldType::Game) { World = Context.World(); break; }
        if (LastWorld.Get() != World) { Manager.Reset(); LastWorld = World; NextSearch = 0; }
        if (World && !Manager.IsValid() && FPlatformTime::Seconds() >= NextSearch)
        {
            NextSearch = FPlatformTime::Seconds() + 1;
            for (TActorIterator<AActor> It(World); It; ++It)
                if (It->GetClass()->GetFName() == TEXT("BP_ReliefVideoManager_C")) { Manager = *It; break; }
        }
        bool Active = false, Paused = false;
        if (AActor* Actor = Manager.Get())
        {
            if (const FBoolProperty* P = FindFProperty<FBoolProperty>(Actor->GetClass(), TEXT("VideoActive"))) Active = P->GetPropertyValue_InContainer(Actor);
            if (const FBoolProperty* P = FindFProperty<FBoolProperty>(Actor->GetClass(), TEXT("VideoPaused"))) Paused = P->GetPropertyValue_InContainer(Actor);
        }
        const int32 State = Active ? (Paused ? 2 : 1) : 0;
        if (State != LastState)
        {
            LastState = State;
            MAIN_THREAD_EM_ASM({
                window.ghostVideoState = $0;
                if (window.ghostSetVideoState) window.ghostSetVideoState($0);
            }, State);
        }
    }
};
#endif

class FGhostWebModule : public IModuleInterface
{
#if PLATFORM_WASM
    TUniquePtr<FGhostBrowserVideo> Video;
#endif
public:
    virtual void StartupModule() override
    {
#if PLATFORM_WASM
        Video = MakeUnique<FGhostBrowserVideo>();
#endif
    }
    virtual void ShutdownModule() override
    {
#if PLATFORM_WASM
        Video.Reset();
#endif
    }
};
IMPLEMENT_MODULE(FGhostWebModule, GhostWeb)
