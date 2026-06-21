function Title({ text1, text2 }) {
  return (
    <div className="inline-flex gap-2 items-center text-center mb-1 text-[20px] ml-[6px] md:text-[30px]  ">
      <p className="text-blue-100">
        {text1} <span className="text-[#a5faf7] ">{text2}</span>
      </p>
    </div>
  );
}

export default Title;
