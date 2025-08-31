import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  TextField,
} from '@mui/material';
import type { UserType } from './type';
import { useActionState, useState } from 'react';
import type { ActionState } from '../../interfaces';
import type { UserFormValues } from '../../models';
import { createInitialState } from '../../helpers';
import { Visibility, VisibilityOff } from '@mui/icons-material';

export type UserPasswordActionState = ActionState<UserFormValues>;

interface Props {
  open: boolean;
  user?: UserType | null;
  onClose: () => void;
  handleChangePassword: (
    _: UserPasswordActionState | undefined,
    formData: FormData,
    name: string
  ) => Promise<UserPasswordActionState | undefined>;
}

export const UserPasswordDialog = ({ onClose, open, user, handleChangePassword }: Props) => {
  const initialState = createInitialState<UserFormValues>();
  const handleChangePasswordAdapter = (
    state: UserPasswordActionState | undefined,
    formData: FormData
  ) => handleChangePassword(state, formData, user?.username || '');

  const [state, submitAction, isPending] = useActionState(
    handleChangePasswordAdapter,
    initialState
  );
  
  const [showPass, setShowPass] = useState(false);
  const [showPassConfirm, setShowPassConfirm] = useState(false);
  
  const handleClickShowPassword = () => {
    setShowPass((prev) => !prev);
  };
  const handleClickShowPasswordConfirm = () => {
    setShowPassConfirm((prev) => !prev);
  };
  return (
    <Dialog open={open} onClose={onClose} maxWidth={'sm'} fullWidth>
      <DialogTitle>{'Cambiar contraseña' }</DialogTitle>
      <Box key={user?.id } component={'form'} action={submitAction}>
        <DialogContent>
          <TextField
            name="password"
            margin="dense"
            label="Contraseña"
            fullWidth
            required
            variant="outlined"
            disabled={isPending}
            defaultValue={state?.formData?.password || user?.password || ''}
            error={!!state?.errors?.password}
            helperText={state?.errors?.password}
            sx={{ mb: 2 }}
            type={showPass? "text": "password"}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={handleClickShowPassword}
                    edge="end"
                    aria-label="toggle password visibility"
                  >
                    {showPass ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <TextField
            name="confirmPassword"
            margin="dense"
            label="Confirmar Contraseña"
            fullWidth
            required
            variant="outlined"
            disabled={isPending}
            defaultValue={state?.formData?.confirmPassword || user?.confirmPassword || ''}
            error={!!state?.errors?.confirmPassword}
            helperText={state?.errors?.confirmPassword}
            sx={{ mb: 2 }}
            type={showPassConfirm? "text": "password"}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={handleClickShowPasswordConfirm}
                    edge="end"
                    aria-label="toggle password visibility"
                  >
                    {showPassConfirm ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={onClose} color="inherit" disabled={isPending}>
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={isPending}
            startIcon={isPending ? <CircularProgress /> : null}
          >
            { 'Actualizar'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};
