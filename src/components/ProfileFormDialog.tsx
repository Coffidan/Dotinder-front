import React, { useEffect, useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button,
  Stack, MenuItem, Typography, Alert, Box
} from '@mui/material';
import axios from 'axios';
import { API_BASE } from '../utils/dotaHelpers';

export interface ProfileFormValues {
  firstName?: string;
  lastName?: string;
  nickname?: string;
  age?: number | null;
  lookingFor?: string;
  description?: string;
}

const LOOKING_FOR = [
  'Тиммейта для рейтинга',
  'Для фана',
  'Для турниров',
  'Просто поиграть вечерами',
];

const EMPTY: ProfileFormValues = {
  firstName: '',
  lastName: '',
  nickname: '',
  age: null,
  lookingFor: '',
  description: '',
};

// Иконка Steam (simple-icons, viewBox 0 0 24 24)
const SteamIcon: React.FC<{ size?: number }> = ({ size = 22 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" style={{ display: 'block' }}>
    <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.825.923 1.479.923.9 0 1.63-.729 1.63-1.629s-.73-1.629-1.63-1.629c-.157 0-.309.023-.453.065l1.523.63c.52.215.767.812.552 1.332-.216.52-.812.766-1.328.55zm8.475-8.776c0-1.272-1.034-2.303-2.306-2.303-1.271 0-2.304 1.031-2.304 2.303 0 1.272 1.033 2.303 2.304 2.303 1.272 0 2.306-1.031 2.306-2.303zm-3.9 0c0-.879.714-1.593 1.594-1.593.879 0 1.594.714 1.594 1.593 0 .88-.715 1.594-1.594 1.594-.88 0-1.594-.714-1.594-1.594z" />
  </svg>
);

// Форма регистрации/редактирования профиля игрока.
// В режиме регистрации (withSteamStep) сначала заполняется анкета, затем — шаг «Подвязать Steam».
// В демо-режиме данные сохраняются локально (см. src/demo/mockApi.ts).
const ProfileFormDialog: React.FC<{
  open: boolean;
  initial?: ProfileFormValues;
  title?: string;
  submitLabel?: string;
  withSteamStep?: boolean;
  onClose: () => void;
  onSaved: (profile: any) => void;
}> = ({
  open,
  initial,
  title = 'Регистрация',
  submitLabel = 'Сохранить профиль',
  withSteamStep = false,
  onClose,
  onSaved,
}) => {
  const [values, setValues] = useState<ProfileFormValues>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState<1 | 2>(1);

  useEffect(() => {
    if (open) {
      setValues({ ...EMPTY, ...(initial || {}) });
      setError(null);
      setStep(1);
    }
  }, [open, initial]);

  const set = (field: keyof ProfileFormValues) => (e: any) =>
    setValues((v) => ({ ...v, [field]: e.target.value }));

  const validate = () => {
    if (!values.nickname || !values.nickname.trim()) {
      setError('Укажите игровой ник — он отображается в анкете');
      return false;
    }
    return true;
  };

  const goNext = () => {
    if (validate()) {
      setError(null);
      setStep(2);
    }
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setSaving(true);
    try {
      const res = await axios.put(
        `${API_BASE}/api/players/update-profile`,
        { ...values, age: values.age ? Number(values.age) : null },
        { withCredentials: true }
      );
      onSaved(res.data);
    } catch {
      setError('Не удалось сохранить профиль');
    } finally {
      setSaving(false);
    }
  };

  const fieldSx = {
    '& .MuiOutlinedInput-root': {
      color: 'var(--text)',
      background: 'rgba(255,255,255,0.03)',
      fieldset: { borderColor: 'var(--border)' },
      '&:hover fieldset': { borderColor: 'var(--border-strong)' },
      '&.Mui-focused fieldset': { borderColor: 'var(--accent)' },
    },
    '& .MuiInputLabel-root': { color: 'var(--text-dim)' },
    '& .MuiInputLabel-root.Mui-focused': { color: 'var(--accent)' },
  };

  const onSteamStep = withSteamStep && step === 2;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{ sx: { borderRadius: 2, border: '1px solid var(--border)' } }}
    >
      <DialogTitle
        sx={{
          fontFamily: "'Cinzel', serif",
          fontWeight: 700,
          color: 'var(--text)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        {onSteamStep ? 'Подвязать Steam' : title}
      </DialogTitle>
      <DialogContent sx={{ pt: 3 }}>
        {onSteamStep ? (
          <Stack spacing={2.5} alignItems="center" sx={{ py: 2, textAlign: 'center' }}>
            <Box
              sx={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--accent-soft)',
                border: '1px solid var(--accent-border)',
                color: 'var(--accent)',
              }}
            >
              <SteamIcon size={34} />
            </Box>
            <Typography variant="h6" className="title-font" sx={{ color: 'var(--text)' }}>
              Остался последний шаг
            </Typography>
            <Typography variant="body2" sx={{ color: 'var(--text-dim)', maxWidth: 400 }}>
              Подвяжите аккаунт Steam — к профилю подтянутся MMR, винрейт и медаль.
              Анкета: <b className="gold-text">{values.nickname || '—'}</b>
              {values.firstName ? `, ${values.firstName}` : ''}
              {values.age ? `, ${values.age} лет` : ''}.
            </Typography>
            {error && <Alert severity="error" sx={{ width: '100%' }}>{error}</Alert>}
          </Stack>
        ) : (
          <>
            <Typography variant="body2" sx={{ color: 'var(--text-dim)', mb: 2.5 }}>
              Заполните анкету — эти данные увидят другие игроки и по ним подбираются тиммейты.
            </Typography>
            <Stack spacing={2}>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <TextField fullWidth label="Имя" value={values.firstName || ''} onChange={set('firstName')} sx={fieldSx} />
                <TextField fullWidth label="Фамилия" value={values.lastName || ''} onChange={set('lastName')} sx={fieldSx} />
              </Stack>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <TextField
                  fullWidth
                  required
                  label="Игровой ник"
                  value={values.nickname || ''}
                  onChange={set('nickname')}
                  sx={fieldSx}
                />
                <TextField
                  type="number"
                  label="Возраст"
                  value={values.age ?? ''}
                  onChange={set('age')}
                  sx={{ ...fieldSx, maxWidth: { sm: 160 } }}
                />
              </Stack>
              <TextField
                select
                fullWidth
                label="Кого ищет"
                value={values.lookingFor || ''}
                onChange={set('lookingFor')}
                sx={fieldSx}
              >
                {LOOKING_FOR.map((o) => (
                  <MenuItem key={o} value={o}>
                    {o}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                fullWidth
                multiline
                minRows={3}
                label="Описание"
                placeholder="Например: ищу для фана, играю вечерами, спокойный микрофон, без токсичности"
                value={values.description || ''}
                onChange={set('description')}
                sx={fieldSx}
              />
              {error && <Alert severity="error">{error}</Alert>}
            </Stack>
          </>
        )}
      </DialogContent>
      <DialogActions sx={{ p: 2.5, borderTop: '1px solid var(--border)' }}>
        {onSteamStep ? (
          <>
            <Button onClick={() => { setError(null); setStep(1); }} variant="outlined">
              Назад
            </Button>
            <Button
              onClick={handleSubmit}
              variant="contained"
              disabled={saving}
              startIcon={<SteamIcon size={18} />}
              sx={{
                background: 'var(--accent)',
                fontWeight: 600,
                '&:hover': { background: 'var(--accent-hover)' },
              }}
            >
              {saving ? 'Подключаем...' : 'Подвязать Steam'}
            </Button>
          </>
        ) : (
          <>
            <Button onClick={onClose} variant="outlined">
              Отмена
            </Button>
            <Button
              onClick={withSteamStep ? goNext : handleSubmit}
              variant="contained"
              disabled={saving}
              sx={{
                background: 'var(--accent)',
                fontWeight: 600,
                '&:hover': { background: 'var(--accent-hover)' },
              }}
            >
              {withSteamStep ? 'Далее' : (saving ? 'Сохраняем...' : submitLabel)}
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default ProfileFormDialog;
