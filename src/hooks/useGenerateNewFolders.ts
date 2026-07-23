import { useState } from "react";

// Debounce hook
const useGenerateNewFolders = () => {
  const [generatedFolders, setGeneratedFolders] = useState<
    { id: number; name: string }[]
  >([]);

  // generate folder in UI
  const generateNewFolder = () => {
    const alreadyGenerated = [...generatedFolders];
    const newGenerated = {
      id: alreadyGenerated.length + 1,
      name: `New Folder ${alreadyGenerated.length + 1}`,
    };
    const combined = [...alreadyGenerated, newGenerated];
    setGeneratedFolders(combined);
  };
  // remove created folder from UI after saving to DB
  const removedCreatedFolder = (folderIdToRemove: number) => {
    setGeneratedFolders((prev) =>
      prev.filter((item) => item.id !== folderIdToRemove),
    );
  };

  return {
    generatedFolders,
    generateNewFolder,
    removedCreatedFolder,
  };
};

export default useGenerateNewFolders;
