import { NativeTabs } from "expo-router/native-tabs";

export default function TabLayout() {
  return (
    <NativeTabs tintColor="#0284c7" indicatorColor="rgba(37,41,46,0.2)" rippleColor="rgba(37,41,46,0.3)">
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Inicio</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: "house", selected: "house.fill" }}
          md="home"
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="about">
        <NativeTabs.Trigger.Label>Acerca de</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: "info.circle", selected: "info.circle.fill" }}
          md="info"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
