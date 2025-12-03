const HomeModal = ({ data }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 py-4 cursor-pointer">
      {data.map((data, index) => (
        <div key={index} className="my-2">
          <p className="text-[16px]">{data.title}</p>
          <p className="text-[16px] text-gray-400 hover:text-gray-600">
            {data.content}
          </p>
        </div>
      ))}
    </div>
  );
};

export default HomeModal;
