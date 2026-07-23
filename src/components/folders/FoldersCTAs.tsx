import type { imageData } from "@/types/apiDataTypes";
import { Button } from "../ui/button";
import CreateNewFolderButton from "./CreateNewFolderButton";
import SortingDropdown from "./SortingDropdown";
import DisplayToggleButton from "./DisplayToggleButton";
import ImageCounter from "./ImageCounter";

const FoldersCTAs = ({
  imagesIds,
  folderImages,
  handelCreateFolder,
  handleDeleteClick,
  handleSelectAll,
  clearImagesSelect,
  isIncreased,
  isDecreased,
  animationKey,
}: {
  imagesIds: string[];
  folderImages: imageData[];
  handelCreateFolder: () => void;
  handleDeleteClick: () => void;
  handleSelectAll: (imageIds: string[]) => void;
  clearImagesSelect: () => void;
  isIncreased: boolean;
  isDecreased: boolean;
  animationKey: number;
}) => {
  return (
    <div className="flex flex-col gap-3 sticky top-(--nav-height) z-50 bg-background py-4">
      {/* delete all images */}
      {folderImages.length && imagesIds.length ? (
        <div className="flex items-center gap-1.5 justify-end flex-wrap">
          <Button
            type="button"
            className="cursor-pointer py-4 px-2"
            disabled={imagesIds.length === 0}
            onClick={() => handleSelectAll(folderImages.map((item) => item.id))}
          >
            Select All Images
          </Button>
          <Button
            type="button"
            className="cursor-pointer py-4 px-2 flex items-center gap-1"
            disabled={imagesIds.length === 0}
            onClick={() => clearImagesSelect()}
          >
            <span>Deselect</span>
            <ImageCounter
              count={imagesIds.length}
              isDecreased={isDecreased}
              isIncreased={isIncreased}
              animationKey={animationKey}
            />
            <span>Images</span>
          </Button>
          <Button
            type="button"
            variant="destructive"
            className="cursor-pointer py-4 px-2 flex items-center gap-1"
            disabled={imagesIds.length === 0}
            onClick={handleDeleteClick}
          >
            <span>Delete</span>
            <ImageCounter
              count={imagesIds.length}
              isDecreased={isDecreased}
              isIncreased={isIncreased}
              animationKey={animationKey}
            />
            <span>Images</span>
          </Button>
        </div>
      ) : null}
      {/* CTA */}
      <div className="flex items-center justify-between">
        {/* Create Folder Button */}
        <CreateNewFolderButton handleCreateFolder={handelCreateFolder} />
        <div className="flex items-center gap-3">
          {/* sorting */}
          <SortingDropdown />
          {/* Toggle Display */}
          <DisplayToggleButton />
        </div>
      </div>
    </div>
  );
};

export default FoldersCTAs;
