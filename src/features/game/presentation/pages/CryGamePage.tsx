import Loader from '@/core/components/Loader';
import Button from '@/core/components/ui/button';
import { cn } from '@/core/utils/cn';
import { useGetAllPokemons } from '@/features/pokemon/domain/hooks/pokemon.hook';
import { AudioLines } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function CryGamePage() {
  const [randomArrayOfPokemon, setRandomArrayOfPokemon] = useState<number[]>(
    [],
  );
  const [randomNumber, setRandomNumber] = useState<number>(0);
  const [selectedPokemon, setSelectedPokemon] = useState<number | null>(null);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const { data: pokemons } = useGetAllPokemons({ offset: 0, limit: 151 });

  const generateRandomNumber = (max: number) => {
    return Math.floor(Math.random() * max) + 1;
  };

  const generateArrayOfRandomNumbers = (count: number, max: number) => {
    const randomNumbers: number[] = [];
    while (randomNumbers.length < count) {
      const randomNumber = generateRandomNumber(max);
      if (!randomNumbers.includes(randomNumber)) {
        randomNumbers.push(randomNumber);
      }
    }
    return randomNumbers;
  };

  const playCry = (cry: string) => {
    const audio = new Audio(cry);
    audio.play();
  };

  const generateGame = () => {
    setRandomArrayOfPokemon(generateArrayOfRandomNumbers(3, 151));
    setRandomNumber(generateRandomNumber(3) - 1);
    setSelectedPokemon(null);
    setIsFinished(false);
  };

  const selectPokemon = (pokemonId: number) => {
    if (isFinished) return;
    setSelectedPokemon(randomArrayOfPokemon[pokemonId]);
  };

  useEffect(() => {
    generateGame();
  }, []);

  if (!pokemons) return <Loader />;

  const pokemonToGuess = randomArrayOfPokemon[randomNumber];

  return (
    <div className="p-8 pt-20 flex flex-col gap-8 items-center">
      <div>
        <h1>Jeu du cri</h1>
        <p className="text-blue font-semibold">
          Essaye de reconnaitre a quel pokemon appartient ce cri
        </p>
      </div>
      <div className="flex items-center gap-6">
        <div
          className={cn(
            'w-50 cursor-pointer hover:scale-105 transition duration-300 rounded-3xl',
            selectedPokemon === randomArrayOfPokemon[0] &&
              'border-4 border-dark-blue bg-dark-blue/20',
          )}
        >
          <img
            src={pokemons[randomArrayOfPokemon[0]].img.base}
            onClick={() => selectPokemon(0)}
          />
          <h3 className="text-center">
            {pokemons[randomArrayOfPokemon[0]].name.fr}
          </h3>
        </div>
        <div
          className={cn(
            'w-50 cursor-pointer hover:scale-105 transition duration-300 rounded-3xl',
            selectedPokemon === randomArrayOfPokemon[1] &&
              'border-4 border-dark-blue bg-dark-blue/20',
          )}
        >
          <img
            src={pokemons[randomArrayOfPokemon[1]].img.base}
            onClick={() => selectPokemon(1)}
          />
          <h3 className="text-center">
            {pokemons[randomArrayOfPokemon[1]].name.fr}
          </h3>
        </div>
        <div
          className={cn(
            'w-50 cursor-pointer hover:scale-105 transition duration-300 rounded-3xl',
            selectedPokemon === randomArrayOfPokemon[2] &&
              'border-4 border-dark-blue bg-dark-blue/20',
          )}
        >
          <img
            src={pokemons[randomArrayOfPokemon[2]].img.base}
            onClick={() => selectPokemon(2)}
          />
          <h3 className="text-center">
            {pokemons[randomArrayOfPokemon[2]].name.fr}
          </h3>
        </div>
      </div>
      <div className="flex items-center gap-4">
        {isFinished ? (
          <div className="text-blue text-xl font-semibold flex items-center gap-4">
            {selectedPokemon === pokemonToGuess ? (
              <p>Bravo, tu as gagné !</p>
            ) : (
              <p>
                Dommage, le pokemon etait {pokemons[pokemonToGuess].name.fr}
              </p>
            )}
            <Button onClick={() => generateGame()}>Rejouer</Button>
          </div>
        ) : (
          <>
            <Button onClick={() => playCry(pokemons[pokemonToGuess].cry)}>
              <AudioLines />
            </Button>
            <Button
              disabled={selectedPokemon === null}
              variant={selectedPokemon === null ? 'disabled' : 'default'}
              onClick={() => setIsFinished(true)}
            >
              Valider
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
