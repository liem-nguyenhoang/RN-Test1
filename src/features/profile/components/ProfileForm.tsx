import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import TextField from '@/shared/components/form/TextField';
import Button from '@/shared/components/ui/Button';
import { theme } from '@/common/theme';
import { validateName } from '@/features/profile/validators';
import type { Profile } from '@/features/profile/models';

type Props = {
  value?: Profile | null;
  onSubmit: (patch: Partial<Profile>) => void | Promise<void>;
  loading?: boolean;
};

export default function ProfileForm({ value, onSubmit, loading }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [nameErr, setNameErr] = useState<string | null>(null);

  useEffect(() => {
    if (value) {
      setName(value.name ?? '');
      setEmail(value.email);
    }
  }, [value?.id]);

  const handleSave = async () => {
    const e = validateName(name);
    setNameErr(e);
    if (!e) await onSubmit({ name });
  };

  return (
    <View style={{ gap: theme.spacing(2) }}>
      <TextField label="Name" value={name} onChangeText={setName} error={nameErr ?? undefined} />
      <TextField label="Email" value={email} editable={false} />
      <Button label={loading ? 'Saving...' : 'Save'} onPress={handleSave} />
    </View>
  );
}
