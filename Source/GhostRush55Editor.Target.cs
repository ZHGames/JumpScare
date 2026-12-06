using UnrealBuildTool;
public class GhostRush55EditorTarget : TargetRules
{
    public GhostRush55EditorTarget(TargetInfo Target) : base(Target)
    {
        Type = TargetType.Editor;
        DefaultBuildSettings = BuildSettingsVersion.V8;
        IncludeOrderVersion = EngineIncludeOrderVersion.Unreal5_9;
        ExtraModuleNames.Add("GhostRushRuntime");
    }
}
