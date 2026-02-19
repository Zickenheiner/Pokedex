import { useForm, type SubmitHandler } from 'react-hook-form';
import { useLogin } from '../../domain/hooks/auth.hook';
import Button from '@/core/components/ui/button';
import { useState } from 'react';

type Inputs = {
  username: string;
  password: string;
};

export default function LoginPage() {
  const { register, handleSubmit } = useForm<Inputs>();
  const { mutate: login } = useLogin();
  const [message, setMessage] = useState('');

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    login(data, {
      onError: () => {
        setMessage(
          'Échec de la connexion. Veuillez vérifier vos identifiants.',
        );
      },
    });
  };

  return (
    <div className="h-screen w-creen flex flex-col justify-center items-center gap-4 bg-black">
      <h1>Se connecter</h1>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-70 w-full flex flex-col gap-4"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="username">Nom</label>
          <input
            type="text"
            id="username"
            {...register('username')}
            required
            className="bg-white text-black rounded-lg px-3 py-1"
            placeholder="Votre nom d'utilisateur"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="password">Mot de passe</label>
          <input
            type="password"
            id="password"
            {...register('password')}
            required
            className="bg-white text-black rounded-lg px-3 py-1"
            placeholder="Votre mot de passe"
          />
        </div>
        <Button type="submit" animation={true}>
          Connexion
        </Button>
        <p className="text-red-500 text-sm">{message}</p>
      </form>
    </div>
  );
}
