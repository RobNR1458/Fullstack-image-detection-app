export default function Rank({ user }) {
  const { name, entries } = user;
  return (
    <div className="h-auto self-end">
      <div className="mx-auto inline-block text-center font-mono text-[25px] text-white">
        {`${name}, your current entry count is...`}
      </div>
      <div className="text-center font-mono text-xl font-bold text-white">
        {entries}
      </div>
    </div>
  );
}
