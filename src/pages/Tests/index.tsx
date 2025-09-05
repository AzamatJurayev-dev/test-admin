import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteTest, getTests, updateQuestionStatus } from "./api";
import { AppText } from "../../components/ui/AppText";
import {
  Dropdown,
  Modal,
  Pagination,
  QRCode,
  Select,
  Spin,
  type MenuProps,
} from "antd";
import { EllipsisOutlined, QrcodeOutlined } from "@ant-design/icons";
import { AppBadge } from "../../components/ui/AppBadge";
import { useState } from "react";
import { AppInput } from "../../components/ui/AppInput";
import { getCategories } from "../Category/api";
import { levels } from "../../constants";
import { AppButton } from "../../components/ui/AppButton";
import { useDebounce } from "../../hooks/useDebaunce";
import type { Test } from "./types";
import TestForm from "../CreateTest/components/TestForm";
import { useNavigate } from "react-router-dom";

const TestsPage = () => {
  const [openQr, setOpenQr] = useState(false);
  const [openModalForm, setOpenModalForm] = useState(false);
  const [selectedItem, setSelectedItem] = useState<Test | null>(null);
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const [check, setCheck] = useState<number[]>([]);
  const [filters, setFilters] = useState({
    page: 1,
    pageSize: 10,
    department: "",
    level: "",
    title: "",
  });
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const debouncedSearch = useDebounce(filters.title, 1000);
  const items = (item: Test): MenuProps["items"] => [
    {
      key: "1",
      label: "Show Detail",
      onClick: () => {
        navigate(`/tests/${item.id}`);
      },
    },
    {
      key: "2",
      label: "Edit",
      onClick: () => {
        setSelectedItem(item);
        setOpenModalForm(true);
      },
    },
    {
      key: "3",
      label: "Delete",
      danger: true,
      onClick: () => handleDeleteClick(item.id),
    },
  ];

  const { data, isPending } = useQuery({
    queryKey: [
      "tests",
      {
        page: filters.page,
        pageSize: filters.pageSize,
        depId: filters.department,
        level: filters.level,
        title: debouncedSearch,
      },
    ],
    queryFn: () =>
      getTests({
        page: filters.page,
        pageSize: filters.pageSize,
        depId: filters.department,
        level: filters.level,
        title: debouncedSearch,
      }),
  });
  const { data: category } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
  const updateStatus = useMutation({
    mutationFn: ({ id, status }: { id: number; status: boolean }) =>
      updateQuestionStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tests"] });
    },
  });
  const handleSubmit = (id: number, value: boolean) => {
    updateStatus.mutate({ id, status: value });
  };
  const handleShowQr = (code: string) => {
    setSelectedCode(code);
    setOpenQr(true);
  };
  const deleteMutation = useMutation({
    mutationFn: deleteTest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tests"] });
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
  const handleCheck = (id: number) => {
    setCheck((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };
  const allIds = data?.data?.map((item) => item.id) || [];
  return (
    <div className="flex flex-col gap-4">
      <header>
        <AppText variant="header">Tests</AppText>
      </header>

      <div className="col-span-full xl:col-span-6 bg-white dark:bg-gray-800 shadow-xs rounded-xl">
        <header className="px-5 py-4 border-b border-gray-100 dark:border-gray-700/60 flex items-center justify-between">
          <AppText>Tests List</AppText>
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
                    <th className="p-4 text-left">Savol Matni</th>
                    <th className="py-4 px-8">Level</th>
                    <th className="p-4">Duration</th>
                    <th className="p-4">Test Date</th>
                    <th className="p-4">Start/Stop</th>
                    <th className="p-4">QR Code</th>
                    <th className="p-4 ">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-sm divide-y divide-gray-200 dark:divide-gray-700/60 dark:text-white">
                  {data?.data.map((item, index) => (
                    <tr
                      key={item.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                      <td className="p-4">
                        <input
                          type="checkbox"
                          checked={check.includes(item.id)}
                          onChange={() => handleCheck(item.id)}
                        />
                      </td>

                      <td className="p-4">{index + 1}</td>

                      <td className="p-4">
                        <div>
                          {item.title}{" "}
                          {item.status ? (
                            <AppBadge
                              variant="success"
                              size="sm"
                              className="bg-green-100 text-green-700"
                            >
                              Active
                            </AppBadge>
                          ) : (
                            <AppBadge
                              size="sm"
                              className="bg-gray-200 text-gray-600"
                            >
                              Inactive
                            </AppBadge>
                          )}
                        </div>
                      </td>

                      <td className="text-center">
                        <AppBadge
                          size="sm"
                          variant={
                            item.difficulty === "low"
                              ? "success"
                              : item.difficulty === "medium"
                              ? "warning"
                              : item.difficulty === "hard"
                              ? "danger"
                              : "default"
                          }
                        >
                          {item.difficulty || "no level"}
                        </AppBadge>
                      </td>
                      <td className="text-center">{item.duration}</td>
                      <td className="text-center">{item.testDate}</td>
                      <td className="text-center">
                        <button
                          onClick={() => handleSubmit(item.id, !item.status)}
                          className={`py-1 px-2 text-xsm font-medium rounded-lg transition ${
                            item.status
                              ? "bg-red-100 text-red-600 hover:bg-red-200"
                              : "bg-green-100 text-green-600 hover:bg-green-200"
                          }`}
                        >
                          {item.status ? "Stop" : "Start"}
                        </button>
                      </td>
                      <td className="text-center">
                        {item.status ? (
                          <button
                            onClick={() => handleShowQr(item.code)}
                            className="py-1 px-2 text-sm font-medium bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition"
                          >
                            Show QR <QrcodeOutlined />
                          </button>
                        ) : (
                          <AppBadge size="sm" variant="danger">
                            no start
                          </AppBadge>
                        )}
                      </td>
                      <td className="p-4 text-center">
                        <Dropdown
                          menu={{ items: items(item) }}
                          trigger={["click"]}
                          // placement="bottomLeft"
                        >
                          <EllipsisOutlined className="text-gray-500 dark:text-white text-xl cursor-pointer" />
                        </Dropdown>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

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
      <Modal
        title="Test QR and Pin"
        centered
        open={openQr}
        onCancel={() => setOpenQr(false)}
        footer={false}
      >
        <div className="flex flex-col gap-4 justify-center items-center">
          {selectedCode && (
            <>
              <QRCode value={selectedCode} />
              <AppText>Pin Code: {selectedCode}</AppText>
            </>
          )}
        </div>
      </Modal>
      <Modal
        title="Update Test"
        open={openModalForm}
        onCancel={() => setOpenModalForm(false)}
        footer={false}
        centered
      >
        <TestForm
          selectedItem={selectedItem}
          onClose={() => setOpenModalForm(false)}
        />
      </Modal>
    </div>
  );
};

export default TestsPage;
