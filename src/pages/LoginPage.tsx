import React, { useEffect, useState } from 'react';
import { Box, Typography, Stack, Divider, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import LogoMark from '../components/LogoMark';
import ProfileFormDialog from '../components/ProfileFormDialog';

const FEATURES = [
  { icon: '🎯', text: 'Подбор тиммейтов по MMR, роли и винрейту' },
  { icon: '💬', text: 'Приватные чаты с тиммейтами' },
  { icon: '⚡', text: 'Автоматическое обновление статистики' },
  { icon: '🏆', text: 'Фильтры по роли: Carry / Mid / Offlane / Support' },
];

const LoginPage: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [regOpen, setRegOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Вход без Steam: компьютер уже помнит игрока — сразу в меню.
  const handleLogin = () => {
    navigate('/profile');
  };

  return (
    <Box className="login-page">
      <Box className={`login-content ${mounted ? 'login-visible' : ''}`}>
        <Box className="dota-panel login-panel" sx={{ px: { xs: 3, sm: 4.5 }, py: { xs: 4, sm: 5 } }}>
          <Stack alignItems="center" spacing={0}>
            <LogoMark size={60} />

            <Box className="login-international" sx={{ mt: 2.5 }}>
              <Box className="login-line login-line-left" />
              <span>Dota 2 Team Finder</span>
              <Box className="login-line login-line-right" />
            </Box>

            <Typography variant="h1" component="h1" className="login-logo-text">
              DOTINDER
            </Typography>

            <Typography variant="subtitle1" className="login-subtitle">
              Найди своих. Побеждай вместе.
            </Typography>

            <Divider sx={{ width: '100%', my: 3, borderColor: 'rgba(255,255,255,0.08)' }} />

            <Typography variant="body1" className="login-description">
              Найди <span className="gold-text">идеальных тиммейтов</span> по MMR, роли и стилю игры.
              Собери состав, который выведет тебя к Immortal.
            </Typography>

            <Stack spacing={1.2} sx={{ width: '100%', mb: 3.5 }}>
              {FEATURES.map((t, i) => (
                <Box
                  key={i}
                  className="login-feature"
                  sx={{
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? 'translateX(0)' : 'translateX(-14px)',
                    transition: `all 0.5s ease ${0.15 + i * 0.08}s`,
                  }}
                >
                  <Typography sx={{ fontSize: 17 }}>{t.icon}</Typography>
                  <Typography variant="body2" className="login-feature-text">
                    {t.text}
                  </Typography>
                </Box>
              ))}
            </Stack>

            <Stack spacing={1.4} sx={{ width: '100%', alignItems: 'center' }}>
              {/* Вход — для тех, кого браузер уже помнит (без Steam) */}
              <Button
                className="btn-dota-primary"
                variant="contained"
                onClick={handleLogin}
                size="large"
                disableElevation
                sx={{
                  width: '100%',
                  maxWidth: 340,
                  py: 1.6,
                  fontSize: '0.95rem',
                  borderRadius: '10px',
                  letterSpacing: '0.02em',
                }}
              >
                Вход
              </Button>

              {/* Регистрация: сначала анкета, затем «Подвязать Steam» */}
              <Button
                className="btn-dota-radiant"
                variant="outlined"
                onClick={() => setRegOpen(true)}
                size="large"
                disableElevation
                sx={{
                  width: '100%',
                  maxWidth: 340,
                  py: 1.6,
                  fontSize: '0.95rem',
                  borderRadius: '10px',
                  letterSpacing: '0.02em',
                }}
              >
                Регистрация
              </Button>

              <Typography variant="caption" sx={{ color: 'var(--text-mute)', textAlign: 'center', mt: 0.5, lineHeight: 1.5 }}>
                Новым игрокам — «Регистрация»: заполните анкету и подвяжете Steam.<br />
                Если ты уже заходил, кнопка «Вход» откроет меню сразу.
              </Typography>
            </Stack>
          </Stack>
        </Box>
      </Box>

      <ProfileFormDialog
        open={regOpen}
        title="Регистрация"
        withSteamStep
        onClose={() => setRegOpen(false)}
        onSaved={() => {
          setRegOpen(false);
          navigate('/profile');
        }}
      />
    </Box>
  );
};

export default LoginPage;
