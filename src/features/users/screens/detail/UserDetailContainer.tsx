import React from 'react';
import { useUser } from '@/features/users/hooks/useUsers';
import UserDetailView from './UserDetailView';

type Props = { route: any };

export default function UserDetailContainer({ route }: Props) {
  const { id } = route.params as { id: string };
  const { item, loading } = useUser(id);
  const title = `User Detail ${loading ? '(loading...)' : ''}`;
  const content = JSON.stringify(item, null, 2);
  return <UserDetailView title={title} content={content} />;
}
