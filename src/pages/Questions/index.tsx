import React, { useState } from "react";
import { AppButton } from "../../components/ui/AppButton";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteQuestion, getQuestions } from "./api";
import AppDrawer from "../../components/ui/AppDrawer";
import { AppText } from "../../components/ui/AppText";
import { ArrowDawnIcon, PenIcon, TrashIcon } from "../../icons";
import QuestionForm from "./components/Form";
import { Modal, Pagination, Select, Spin } from "antd";
import { getCategories } from "../Category/api";
import { levels } from "../../constants";
import { AppInput } from "../../components/ui/AppInput";
import { useDebounce } from "../../hooks/useDebaunce";
import { type QuestionAttribute } from "./types";
import { AppBadge } from "../../components/ui/AppBadge";

const QuestionPage: React.FC = () => {
  const [openDrawer, setOpenDrawer] = useState(false);
  const [collapsedItems, setCollapsedItems] = useState<{
    [key: number]: boolean;
  }>({});
  const [check, setCheck] = useState<number[]>([]);
  const [filters, setFilters] = useState({
    page: 1,
    pageSize: 10,
    department: "",
    level: "",
    title: "",
  });
  const [selectedItem, setSelectedItem] = useState<QuestionAttribute | null>(
    null
  );
  const queryClient = useQueryClient();
  const debouncedSearch = useDebounce(filters.title, 1000);

  const toggleCollapse = (id: number) => {
    setCollapsedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleCheck = (id: number) => {
    setCheck((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const { data, isPending } = useQuery({
    queryKey: [
      "questions",
      {
        ...filters,
        title: debouncedSearch,
      },
    ],
    queryFn: () =>
      getQuestions({
        ...filters,
        title: debouncedSearch,
      }),
  });

  const { data: category } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteQuestion,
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

  const allIds = data?.data?.map((item) => item.id) || [];

  return (
    <div className="flex flex-col gap-4">
      <header className="flex justify-between items-center">
        <AppText variant="header1">Question</AppText>
        <AppButton onClick={() => setOpenDrawer(true)}>
          Add New Question
        </AppButton>
      </header>

      {check.length > 1 && (
        <div className="flex gap-4 items-center">
          <AppText>{check.length} ta savol tanlandi</AppText>
          <AppButton className="w-fit">o`chirish</AppButton>
        </div>
      )}

      <AppDrawer
        open={openDrawer}
        close={() => setOpenDrawer(false)}
        title="Savol qo‘shish"
      >
        <QuestionForm
          close={() => {
            setOpenDrawer(false);
            setSelectedItem(null);
          }}
          selectedItem={selectedItem}
        />
      </AppDrawer>

      <div className="col-span-full xl:col-span-6 bg-white dark:bg-gray-800 shadow-xs rounded-xl">
        <header className="px-5 py-4 border-b border-gray-100 dark:border-gray-700/60 flex items-center justify-between">
          <AppText>Questions List</AppText>
          <AppButton variant="submit">Dowload Excel</AppButton>
        </header>
        <div className="">
          <Spin spinning={isPending}>
            <div className="overflow-x-auto">
              <div className="p-3 grid grid-cols-4 gap-3 items-center">
                <AppInput
                  className="py-1 rounded-md border-gray-300"
                  placeholder="Qidirish"
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, title: e.target.value }))
                  }
                />
                <Select
                  placeholder="Bulimni tanlang"
                  value={filters.department || undefined}
                  onChange={(value) =>
                    setFilters((prev) => ({
                      ...prev,
                      department: value,
                      page: 1,
                    }))
                  }
                  options={category?.data.map((item) => ({
                    value: item.id,
                    label: item.title,
                  }))}
                />
                <Select
                  placeholder="Saval darajasi"
                  value={filters.level || undefined}
                  onChange={(value) =>
                    setFilters((prev) => ({ ...prev, level: value, page: 1 }))
                  }
                  options={levels}
                />
                {(filters.department || filters.level) && (
                  <button
                    onClick={() =>
                      setFilters((prev) => ({
                        ...prev,
                        department: "",
                        level: "",
                      }))
                    }
                    className="text-sm bg-red-600 font-bold text-white border border-gray-200 rounded-lg px-3 py-1"
                  >
                    filterni tozalash
                  </button>
                )}
              </div>

              {/* Table */}
              <table className="table-auto w-full">
                <thead className="text-sm font-semibold  text-gray-400 dark:text-white bg-gray-50 dark:bg-gray-700/50">
                  <tr className="">
                    <th className="p-4">
                      <input
                        type="checkbox"
                        checked={
                          check.length === allIds.length && allIds.length > 0
                        }
                        onChange={(e) => {
                          if (e.target.checked) {
                            setCheck(allIds);
                          } else {
                            setCheck([]);
                          }
                        }}
                      />
                    </th>
                    <th className="p-4">№</th>
                    <th className="p-4 w-full text-left">Savol Matni</th>
                    <th className="py-4 px-8 text-center">Category</th>
                    <th className="py-4 px-8">Level</th>
                    <th className="p-4  w-40">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-sm divide-y divide-gray-200 dark:divide-gray-700/60 dark:text-white">
                  {data?.data.map((item, index) => (
                    <tr
                      key={item.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                      {/* Checkbox */}
                      <td className="p-4">
                        <input
                          type="checkbox"
                          checked={check.includes(item.id)}
                          onChange={() => handleCheck(item.id)}
                        />
                      </td>

                      {/* № */}
                      <td className="p-4">{index + 1}</td>

                      {/* Savol Matni */}
                      <td className="p-4">
                        <div>
                          {item.question_text}
                          {collapsedItems[item.id] && (
                            <div className="mt-2">
                              {item.options.map((opt) => (
                                <p
                                  key={opt.id}
                                  className={
                                    item.correctAnswer === opt.id
                                      ? "text-green-500 font-bold"
                                      : ""
                                  }
                                >
                                  {opt.id}. {opt.text}
                                </p>
                              ))}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-8 text-center">
                        {item.category.data.title}
                      </td>
                      <td className="text-center">
                        <AppBadge
                          size="sm"
                          variant={
                            item.level === "low"
                              ? "success"
                              : item.level === "medium"
                              ? "warning"
                              : item.level === "hard"
                              ? "danger"
                              : "default"
                          }
                        >
                          {item.level || "no level"}
                        </AppBadge>
                      </td>
                      {/* Actions */}
                      <td className="p-4 text-right w-40">
                        <div className="flex items-center justify-end gap-3">
                          {/* Collapse */}
                          <button onClick={() => toggleCollapse(item.id)}>
                            <ArrowDawnIcon
                              className={`w-3 h-3 shrink-0 ml-1 fill-current text-gray-500 dark:text-white ${
                                collapsedItems[item.id] && "rotate-180"
                              }`}
                            />
                          </button>

                          {/* Edit */}
                          <button
                            onClick={() => {
                              setSelectedItem(item);
                              setOpenDrawer(true);
                            }}
                          >
                            <PenIcon className="text-gray-500 dark:text-white size-4" />
                          </button>

                          {/* Delete */}
                          <button onClick={() => handleDeleteClick(item.id)}>
                            <TrashIcon className="text-gray-500 dark:text-white size-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Pagination */}
              <div className="p-4 border-t border-gray-200 dark:border-gray-700/60">
                <Pagination
                  showSizeChanger
                  align="center"
                  current={filters.page}
                  pageSize={filters.pageSize}
                  pageSizeOptions={[2, 4, 10]}
                  total={data?.meta.pagination.total}
                  onChange={(page, pageSize) =>
                    setFilters((prev) => ({ ...prev, page, pageSize }))
                  }
                />
              </div>
            </div>
          </Spin>
        </div>
      </div>
    </div>
  );
};

export default QuestionPage;
