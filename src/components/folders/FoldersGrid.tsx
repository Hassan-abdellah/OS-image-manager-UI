import type { folderData, imageData } from "@/types/apiDataTypes";
import FolderBox from "./FolderBox";
import FolderImageBox from "../folderImages/FolderImageBox";
import { Fragment, useCallback, useState } from "react";
import DeleteModal from "../common/DeleteModal";
import { useDeleteMultiImages } from "@/hooks/useImages";
import CreateFolderForm from "./CreateFolderForm";
import { useParams } from "react-router";
import { useDisplay } from "@/store/useDisplay";
import clsx from "clsx";
import useGenerateNewFolders from "@/hooks/useGenerateNewFolders";
import FoldersCTAs from "./FoldersCTAs";
import useSelectImages from "@/hooks/useSelectImages";

const FoldersGrid = ({
  folders,
  folderImages,
}: {
  folders: folderData[];
  folderImages: imageData[];
}) => {
  const { isGridView, isListView } = useDisplay();

  const { id: folderId } = useParams();
  const {
    imagesIds,
    clearImagesSelect,
    handleSelectAll,
    handleSelectImage,
    isImageSelected,
    isIncreased,
    isDecreased,
    animationKey,
  } = useSelectImages();
  const { generatedFolders, generateNewFolder, removedCreatedFolder } =
    useGenerateNewFolders();
  const [isDeleteModal, setIsDeleteModal] = useState<boolean>(false);

  const { deleteMultiImages, isPending: isDeleting } = useDeleteMultiImages();

  const handleDeleteMultiImages = useCallback(async () => {
    if (!imagesIds.length) return;
    await deleteMultiImages(imagesIds);
    clearImagesSelect();
  }, [imagesIds, clearImagesSelect, deleteMultiImages]);

  return (
    <Fragment>
      <div className="flex flex-col gap-4">
        {/* Folder CTAs */}
        <FoldersCTAs
          imagesIds={imagesIds}
          handleSelectAll={handleSelectAll}
          clearImagesSelect={clearImagesSelect}
          folderImages={folderImages}
          handelCreateFolder={() => generateNewFolder()}
          handleDeleteClick={() => setIsDeleteModal(true)}
          isIncreased={isIncreased}
          isDecreased={isDecreased}
          animationKey={animationKey}
        />

        {/* Grid system */}
        <div
          className={clsx("grid", {
            "grid-cols-[repeat(auto-fill,120px)] justify-start gap-x-2 gap-y-4":
              isGridView,
            "grid-cols-1 justify-start gap-x-0 gap-y-1": isListView,
          })}
        >
          {/* new folders */}
          {folderId ? (
            <Fragment>
              {generatedFolders.map((newFolder) => (
                <CreateFolderForm
                  folderName={newFolder.name}
                  parentId={folderId}
                  afterCreateCB={() => removedCreatedFolder(newFolder.id)}
                />
              ))}
            </Fragment>
          ) : null}

          {/* List folders */}
          {folders.map((folder) => (
            <FolderBox folder={folder} key={folder.id} />
          ))}
          {/* list images */}
          {folderImages.map((image) => (
            <FolderImageBox
              folderImage={image}
              key={image.id}
              imagesIds={imagesIds}
              handleSelectImage={handleSelectImage}
              isImageSelected={isImageSelected}
            />
          ))}
        </div>
      </div>

      <DeleteModal
        isOpen={isDeleteModal}
        setIsOpen={setIsDeleteModal}
        modalTitle="DELETE CONFIRMATION"
        modalDescription={`Are You Sure You Want to Delete Those ${imagesIds.length} Selected Images?`}
        isDeleting={isDeleting}
        onDelete={handleDeleteMultiImages}
      />
    </Fragment>
  );
};

export default FoldersGrid;
