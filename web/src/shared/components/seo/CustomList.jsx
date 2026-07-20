export default function CustomList({ items }) {
  return (
    <ul className="space-y-3 pl-5">
      {items.map((item, index) => (
        <li key={index} className="list-disc leading-8 text-slate-700">
          {item}
        </li>
      ))}
    </ul>
  );
}
