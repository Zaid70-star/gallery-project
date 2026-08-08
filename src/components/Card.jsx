function Card({ item }) {
  return (
    <div className="flex flex-col items-center justify-between w-1/5">
      <a href={item.download_url} target="_blank">
        <div className="px-1 mb-3">
          <img
            src={item.download_url}
            alt={item.author}
            className="w-full h-40 object-cover rounded-2xl"
          />
        </div>

        <h2 className="text-lg font-bold text-center text-white">
          {item.author}
        </h2>
      </a>
    </div>
  );
}

export default Card;