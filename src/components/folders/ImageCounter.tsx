import clsx from "clsx";

const ImageCounter = ({
  count,
  isIncreased,
  isDecreased,
  animationKey,
}: {
  count: number;
  isIncreased: boolean;
  isDecreased: boolean;
  animationKey: number;
}) => {
  return (
    <>
      (
      <span
        key={animationKey}
        className={clsx({
          "animate-slide-in-up": isIncreased,
          "animate-slide-in-down": isDecreased,
        })}
      >
        {count}
      </span>
      )
    </>
  );
};

export default ImageCounter;
