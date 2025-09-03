import type { NavigationProp } from '@react-navigation/native';
import type { AppStackParamList } from '@/common/navigation/RootNavigator';

export function goHome(nav: NavigationProp<AppStackParamList>) {
  nav.navigate('Home');
}
