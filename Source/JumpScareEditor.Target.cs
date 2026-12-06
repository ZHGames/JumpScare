using UnrealBuildTool;
public class JumpScareEditorTarget : TargetRules
{
    public JumpScareEditorTarget(TargetInfo Target) : base(Target)
    {
        Type = TargetType.Editor;
        DefaultBuildSettings = BuildSettingsVersion.V8;
        IncludeOrderVersion = EngineIncludeOrderVersion.Unreal5_9;
        ExtraModuleNames.Add("GhostRushRuntime");
    }
}
