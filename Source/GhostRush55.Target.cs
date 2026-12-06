using UnrealBuildTool;
public class GhostRush55Target : TargetRules
{
    public GhostRush55Target(TargetInfo Target) : base(Target)
    {
        Type = TargetType.Game;
        DefaultBuildSettings = BuildSettingsVersion.V8;
        IncludeOrderVersion = EngineIncludeOrderVersion.Unreal5_9;
        ExtraModuleNames.Add("GhostRushRuntime");
        if (Target.Platform == UnrealTargetPlatform.Wasm) WasmPlatform.LinkOptimization = "-Oz";
    }
}
