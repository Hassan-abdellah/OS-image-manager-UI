import { useCallback, useState } from "react";

// use Select Images hook
const useSelectImages = () => {
  const [imagesIds, setImagesIds] = useState<string[]>([]);
  const [isIncreased, setIsIncreased] = useState(false);
  const [isDecreased, setIsDecreased] = useState(false);
  const [animKey, setAnimKey] = useState<number>(0);

  const increase = useCallback(() => {
    setIsIncreased(true);
    setIsDecreased(false);
    setAnimKey((k) => k + 1);
  }, []);
  const decrease = useCallback(() => {
    setIsIncreased(false);
    setIsDecreased(true);
    setAnimKey((k) => k + 1);
  }, []);
  //   select Image
  const handleSelectImage = useCallback(
    (imageId: string) => {
      setImagesIds((prev) =>
        prev.includes(imageId)
          ? prev.filter((id) => id !== imageId)
          : [...prev, imageId],
      );

      if (imagesIds.includes(imageId)) {
        decrease();
      } else {
        increase();
      }
    },
    [imagesIds, setImagesIds, increase, decrease],
  );

  //   select Image
  const handleSelectAll = useCallback(
    (imageIds: string[]) => {
      setImagesIds(imageIds);
      increase();
    },
    [setImagesIds, increase],
  );

  const isImageSelected = useCallback(
    (imageId: string): boolean => {
      const isImageIncluded = imagesIds.includes(imageId);
      return isImageIncluded;
    },

    [imagesIds],
  );

  //   clear all images
  const clearImagesSelect = useCallback(() => {
    setImagesIds([]);
    decrease();
  }, [decrease]);

  return {
    imagesIds,
    handleSelectImage,
    handleSelectAll,
    isImageSelected,
    clearImagesSelect,
    animationKey: animKey,
    isIncreased,
    isDecreased,
  };
};

export default useSelectImages;
