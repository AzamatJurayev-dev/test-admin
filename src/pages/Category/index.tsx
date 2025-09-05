import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createCategory,
  deleteCategory,
  getCategories,
  updateCategory,
} from "./api";
import { AppText } from "../../components/ui/AppText";
import { AppButton } from "../../components/ui/AppButton";
import AppDrawer from "../../components/ui/AppDrawer";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { CategorySchema, type Category, type CategoryType } from "./types";
import { zodResolver } from "@hookform/resolvers/zod";
import { AppTextarea } from "../../components/ui/AppTextarea";
import { AppInput } from "../../components/ui/AppInput";
import { Dropdown, Modal, type MenuProps } from "antd";
import { EllipsisOutlined } from "@ant-design/icons";

const Cagetory = () => {
  const [openDrawer, setOpenDrawer] = useState(false);
  const [selectedItem, setSelectedItem] = useState<CategoryType | null>(null);
  const queryClient = useQueryClient();
  const { data } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
  const { register, handleSubmit, reset } = useForm<Category>({
    resolver: zodResolver(CategorySchema),
  });
  const mutation = useMutation({
    mutationFn: createCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      reset();
      setOpenDrawer(false);
    },
  });
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Category }) =>
      updateCategory(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["questions"] });
      reset();
    },
  });
  const onSubmit = (data: Category) => {
    if (selectedItem) {
      updateMutation.mutate({ id: selectedItem.id, data: data });
    } else {
      mutation.mutate(data);
    }
  };
  useEffect(() => {
    if (selectedItem) {
      reset({ ...selectedItem });
    } else {
      reset();
    }
  }, [reset, selectedItem]);
  const deleteMutation = useMutation({
    mutationFn: deleteCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["questions"] });
    },
  });

  const handleDeleteClick = (id: number) => {
    Modal.confirm({
      title: "Rostdan ham o'chirmoqchimisiz?",
      content: "Bu amalni qaytarib bo'lmaydi.",
      okText: "Ha, o'chir",
      cancelText: "Bekor qilish",
      onOk: () => deleteMutation.mutate(id),
    });
  };
  const items = (item: CategoryType): MenuProps["items"] => [
    {
      key: "1",
      label: "Edit",
      onClick: () => {
        setSelectedItem(item);
        setOpenDrawer(true);
      },
    },
    {
      key: "2",
      label: "Delete",
      danger: true,
      onClick: () => handleDeleteClick(item.id),
    },
  ];
  return (
    <div className="flex flex-col gap-6">
      <header className="flex justify-between items-center">
        <AppText variant="header1">Category</AppText>
        <AppButton onClick={() => setOpenDrawer(true)}>
          Add New Category
        </AppButton>
        <AppDrawer
          open={openDrawer}
          close={() => setOpenDrawer(false)}
          title="Add New Category"
        >
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
          >
            <div className="grid grid-cols-1 gap-4">
              <AppInput label="Title" {...register("title")} />
              <AppTextarea
                label="Description"
                className="h-40"
                {...register("description")}
              />
            </div>

            <AppButton variant="submit" type="submit">
              Submit
            </AppButton>
          </form>
        </AppDrawer>
      </header>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {data?.data.map((item) => (
          <div
            key={item.id}
            className="p-4 bg-white dark:bg-gray-800 shadow-xs rounded-xl border border-gray-200 dark:border-gray-800 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-center">
              <AppText variant="title">{item.title}</AppText>
              <Dropdown
                menu={{ items: items(item) }}
                trigger={["click"]}
                placement="bottomRight"
              >
                <EllipsisOutlined className="text-gray-500 dark:text-white text-xl cursor-pointer" />
              </Dropdown>
            </div>
            <AppText className="mt-1 text-gray-600 dark:text-gray-300">
              {item.description}
            </AppText>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cagetory;
