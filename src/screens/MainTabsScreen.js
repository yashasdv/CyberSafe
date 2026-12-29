import React, { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import BottomTabBar from '../components/BottomTabBar';
import HomeScreen from './HomeScreen';
import CheckHubScreen from './CheckHubScreen';
import LearnHubScreen from './LearnHubScreen';
import HelpHubScreen from './HelpHubScreen';
import { useSettings } from '../context/SettingsContext';

export default function MainTabsScreen({ navigation }) {
  const { t } = useSettings();
  const [activeTab, setActiveTab] = useState('home');

  const tabs = useMemo(
    () => [
      { key: 'home', label: t('tabs.home'), icon: 'home-outline', activeIcon: 'home' },
      { key: 'check', label: t('tabs.check'), icon: 'shield-outline', activeIcon: 'shield-checkmark' },
      { key: 'learn', label: t('tabs.learn'), icon: 'book-outline', activeIcon: 'book' },
      { key: 'help', label: t('tabs.help'), icon: 'medkit-outline', activeIcon: 'medkit' },
    ],
    [t]
  );

  return (
    <View style={styles.root}>
      <View style={styles.content}>
        <View style={[styles.pane, activeTab !== 'home' && styles.hidden]}>
          <HomeScreen navigation={navigation} onSwitchTab={setActiveTab} />
        </View>
        <View style={[styles.pane, activeTab !== 'check' && styles.hidden]}>
          <CheckHubScreen navigation={navigation} />
        </View>
        <View style={[styles.pane, activeTab !== 'learn' && styles.hidden]}>
          <LearnHubScreen navigation={navigation} />
        </View>
        <View style={[styles.pane, activeTab !== 'help' && styles.hidden]}>
          <HelpHubScreen navigation={navigation} />
        </View>
      </View>

      <BottomTabBar tabs={tabs} activeTab={activeTab} onSelectTab={setActiveTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { flex: 1 },
  pane: { flex: 1 },
  hidden: { display: 'none' },
});
