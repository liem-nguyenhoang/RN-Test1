import type { AppStackParamList, AuthStackParamList } from '@/common/navigation/RootNavigator';

declare global {
  namespace ReactNavigation {
    // So that useNavigation/route() infer params across the app
    interface RootParamList extends AppStackParamList, AuthStackParamList {}
  }
}
