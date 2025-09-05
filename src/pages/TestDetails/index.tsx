import React, { useCallback, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteTestQuestion, getTestDetails, updateTest } from "./api";
import { useParams } from "react-router";
import { AppBadge } from "../../components/ui/AppBadge";
import { AppText } from "../../components/ui/AppText";
import { Dropdown, Modal, QRCode, type MenuProps } from "antd";
import { AppButton } from "../../components/ui/AppButton";
import { ArrowDawnIcon } from "../../icons";
import QuestionsList from "../CreateTest/components/QuestionsList";
import QuestionForm from "../Questions/components/Form";
import { EllipsisOutlined } from "@ant-design/icons";
import type { QuestionAttribute } from "../Questions/types";
import type { TestType } from "./types";

const TestDetail: React.FC = () => {
  const [collapsedItems, setCollapsedItems] = useState<Record<number, boolean>>(
    {}
  );
  const [copied, setCopied] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedQuestion, setSelectedQuestion] =
    useState<QuestionAttribute | null>(null);
  const [isQuestionFormOpen, setIsQuestionFormOpen] = useState(false);
  const [check, setCheck] = useState<number[]>([]);
  const { id } = useParams<{ id?: string }>();
  const useId = Number(id);
  const queryClient = useQueryClient();

  const items = (item: QuestionAttribute): MenuProps["items"] => [
    {
      key: "1",
      label: "Edit",
      onClick: () => {
        setSelectedQuestion(item);
        setIsQuestionFormOpen(true);
      },
    },
    {
      key: "2",
      label: "Delete",
      danger: true,
      onClick: () => handleDeleteClick(item.id),
    },
  ];
  const handleDeleteClick = (id: number) => {
    Modal.confirm({
      title: "Rostdan ham o'chirmoqchimisiz?",
      okText: "Ha, o'chir",
      cancelText: "Bekor qilish",
      onOk: () => deleteQuestionMutation.mutate({ id: useId, qId: id }),
    });
  };
  console.log(selectedQuestion);
  const { data, isLoading, isError } = useQuery({
    queryKey: ["tests", useId],
    queryFn: () => getTestDetails(useId!),
    enabled: !!useId,
    staleTime: 1000 * 60,
  });
  const deleteQuestionMutation = useMutation({
    mutationFn: ({ id, qId }: { id: number; qId: number }) =>
      deleteTestQuestion(id, qId),
  });
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: TestType }) =>
      updateTest(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tests", useId] });
    },
  });
  const handleUpdateTest = () => {
    updateMutation.mutate({ id: useId, data: { ...data, questions: check } });
  };
  const questions = data?.questions?.data ?? [];

  const toggleCollapse = useCallback((qid: number) => {
    setCollapsedItems((prev) => ({
      ...prev,
      [qid]: !prev[qid],
    }));
  }, []);

  const copyPin = useCallback(async (pin?: string) => {
    if (!pin) return;
    try {
      await navigator.clipboard.writeText(pin);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  }, []);

  if (isLoading)
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  if (isError)
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-red-500">Test ma'lumotini yuklashda xato bo'ldi.</p>
      </div>
    );

  return (
    <div className="h-full p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <AppText variant="header1">{data?.title || "Test nomi"}</AppText>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-2xl">
            {data?.description || "Test tasnifi yoki qisqacha ma'lumot"}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Status */}
          {data?.status ? (
            <AppBadge variant="success" size="sm">
              Active
            </AppBadge>
          ) : (
            <AppBadge size="sm">Inactive</AppBadge>
          )}

          <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-700 px-3 py-2 rounded-lg shadow-sm">
            <div className="text-xs text-gray-500">Pin</div>
            <div className="font-mono font-semibold select-all">
              {data?.code ?? "-"}
            </div>
            <button
              type="button"
              onClick={() => copyPin(data?.code)}
              className="ml-2 text-sm px-2 py-1 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
              aria-label="Copy pin"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white dark:bg-gray-800 shadow-sm rounded-xl border border-gray-200 dark:border-gray-700 p-5 space-y-4">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex gap-6 items-center">
              <div>
                <div className="text-xs text-gray-400">Duration</div>
                <div className="font-medium">{data?.duration ?? "-"}</div>
              </div>
              <div>
                <div className="text-xs text-gray-400">Date</div>
                <div className="font-medium">{data?.testDate}</div>
              </div>
            </div>

            <div className="text-right">
              <div className="text-xs text-gray-400">Status</div>
              <div className="font-medium">
                {data?.status ? "Active" : "Inactive"}
              </div>
            </div>
          </div>
          <div>
            <AppText variant="header1" className="mb-2">
              Questions ({questions.length})
            </AppText>

            {questions.length > 0 ? (
              <div className="max-h-96 overflow-y-auto pr-2 space-y-3">
                {questions.map((q, idx) => {
                  const isOpen = !!collapsedItems[q.id];
                  return (
                    <div
                      key={q.id}
                      className="bg-gray-50 dark:bg-gray-900 border dark:border-gray-800 rounded-lg p-4 transition-shadow hover:shadow-md"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline gap-3">
                            <div className="text-sm text-gray-500">
                              {idx + 1}.
                            </div>
                            <div className="text-sm font-medium break-words flex gap-2">
                              {q.question_text}
                              <AppBadge size="sm" variant="info">
                                {q.level ? `• ${q.level}` : ""}
                              </AppBadge>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => toggleCollapse(q.id)}
                            aria-expanded={isOpen}
                            aria-controls={`q-${q.id}-options`}
                            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                            title={isOpen ? "Hide options" : "Show options"}
                          >
                            <ArrowDawnIcon
                              className={`size-3 shrink-0 fill-current dark:text-white text-gray-400 transform transition-transform ${
                                isOpen ? "rotate-180" : "rotate-0"
                              }`}
                            />
                          </button>
                          <Dropdown
                            menu={{ items: items(q) }}
                            trigger={["click"]}
                            placement="bottomLeft"
                          >
                            <EllipsisOutlined className="text-gray-500 dark:text-white text-xl cursor-pointer rotate-90" />
                          </Dropdown>
                        </div>
                      </div>

                      <div
                        id={`q-${q.id}-options`}
                        className={`mt-3 overflow-hidden transition-[max-height,opacity] duration-300 ${
                          isOpen
                            ? "max-h-[800px] opacity-100"
                            : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="space-y-1">
                          {q.options.map((opt) => (
                            <div
                              key={opt.id}
                              className={`px-3 py-2 rounded-md text-sm ${
                                q.correctAnswer === opt.id
                                  ? "bg-green-50 dark:bg-green-900/30 font-semibold text-green-700"
                                  : "bg-transparent"
                              }`}
                            >
                              {opt.id}. {opt.text}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-8 text-center">
                <p className="text-gray-500 mb-4">No questions added yet.</p>
                <div className="flex items-center justify-center gap-3">
                  <AppButton
                    onClick={() => {
                      setIsModalOpen(true);
                      setSelectedQuestion(null);
                    }}
                  >
                    Add Existing Question
                  </AppButton>
                  <AppButton
                    onClick={() => {
                      setIsQuestionFormOpen(true);
                      setCheck([]);
                    }}
                    className="bg-white text-gray-900 border hover:text-white"
                  >
                    Create New Question
                  </AppButton>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Side panel */}
        <aside className="bg-white dark:bg-gray-800 shadow-sm rounded-xl border border-gray-200 dark:border-gray-700 p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-gray-400">QR / Share</div>
              <div className="font-medium">{data?.code ?? "-"}</div>
            </div>
            <div>
              {data?.status && (
                <div className="rounded-md p-2 bg-white dark:bg-gray-900 shadow">
                  <QRCode value={String(data?.code ?? "")} size={96} />
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <AppButton
              onClick={() => {
                setIsModalOpen(true);
              }}
              className="w-full"
            >
              Add Questions from Base
            </AppButton>

            <AppButton
              onClick={() => {
                setIsQuestionFormOpen(true);
                setCheck([]);
              }}
              className="w-full"
            >
              Add new Question
            </AppButton>

            {/* <button
              onClick={() => {}}
              className="w-full py-2 rounded-md text-sm text-red-600 border border-red-100 bg-red-50 hover:bg-red-100 transition"
            >
              Delete Test
            </button> */}
          </div>
        </aside>
      </div>
      <Modal
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          setCheck([]);
        }}
        width={800}
        centered
        onOk={handleUpdateTest}
      >
        <QuestionsList check={check} setCheck={setCheck} />
      </Modal>

      <Modal
        open={isQuestionFormOpen}
        onCancel={() => setIsQuestionFormOpen(false)}
        centered
        footer={null}
      >
        <QuestionForm
          selectedItem={selectedQuestion}
          close={() => {
            setIsQuestionFormOpen(false);
            setSelectedQuestion(null);
          }}
        />
      </Modal>
    </div>
  );
};

export default TestDetail;
