export default function Loader() {
  return (
    <div className="h-screen w-screen fixed top-0 left-0 flex flex-col items-center justify-center bg-dark-blue">
      <h1 className="text-5xl text-white font-bold flex items-center gap-4">
        Chargement{' '}
        <img
          src="/images/pokeball.png"
          alt="Loading..."
          className="w-10 h-10 animate-spin"
        />
      </h1>
    </div>
  );
}
