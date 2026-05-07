const HoverItem = ({ item, onEnter, onLeave }) => {
  return (
    <h1
      onMouseEnter={(e) => onEnter(e, item)}
      onMouseLeave={onLeave}
      className="
        text-white
        text-5xl
        md:text-7xl
        font-black
        uppercase
        cursor-pointer
        transition-all
        duration-300
        hover:text-neutral-400
        hover:scale-105
        tracking-tight
      "
    >
      {item.title}
    </h1>
  );
};

export default HoverItem;