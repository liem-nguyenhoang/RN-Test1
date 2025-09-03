import React, { useState } from 'react';
import { View } from 'react-native';
import TextField from '@/shared/components/form/TextField';
import Button from '@/shared/components/ui/Button';
import { validateEmail, validatePassword } from '@/features/auth/validators';
import { useTranslation } from 'react-i18next';
import { theme } from '@/common/theme';

type Props = {
  onSubmit: (payload: { email: string; password: string }) => void | Promise<void>;
  loading?: boolean;
};

export default function LoginForm({ onSubmit, loading }: Props) {
  const { t } = useTranslation();
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('password');
  const [emailErr, setEmailErr] = useState<string | null>(null);
  const [passErr, setPassErr] = useState<string | null>(null);

  const handleSubmit = async () => {
    const e = validateEmail(email);
    const p = validatePassword(password);
    setEmailErr(e);
    setPassErr(p);
    if (!e && !p) {
      await onSubmit({ email, password });
    }
  };

  return (
    <View style={{ gap: theme.spacing(2) }}>
      <TextField label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" error={emailErr ?? undefined} />
      <TextField label="Password" value={password} onChangeText={setPassword} secureTextEntry error={passErr ?? undefined} />
      <Button label={loading ? 'Signing in...' : t('sign_in')} onPress={handleSubmit} />
    </View>
  );
}
