import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { getQuestions } from "../../Questions/api";
import { Fragment, useState } from "react";
import { useDebounce } from "../../../hooks/useDebaunce";
import { getCategories } from "../../Category/api";
import { AppInput } from "../../../components/ui/AppInput";
import { Select } from "antd";
import { levels } from "../../../constants";
import { AppBadge } from "../../../components/ui/AppBadge";
import { CheckCircleOutlined } from "@ant-design/icons";

/* eslint-disable @typescript-eslint/no-explicit-any */
const QuestionsList = ({
  check,
  setCheck,
}: {
  check: number[];
  setCheck: React.Dispatch<React.SetStateAction<number[]>>;
}) => {
  const [filters, setFilters] = useState({
    page: 1,
    pageSize: 5,
    department: "",
    level: "",
    title: "",
  });
  const debouncedSearch = useDebounce(filters.title, 1000);
  const handleScroll = (e: any) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target;
    if (scrollHeight - scrollTop <= clientHeight + 50) {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    }
  };
  const handleCheck = (id: number) => {
    setCheck((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const {
    data: questions,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["questions", { ...filters, title: debouncedSearch }],
    queryFn: ({ pageParam = 1 }) =>
      getQuestions({
        ...filters,
        title: debouncedSearch,
        page: pageParam,
        pageSize: filters.pageSize,
      }),
    getNextPageParam: (lastPage, allPages) => {
      return lastPage?.data.length > 0 ? allPages.length + 1 : undefined;
    },
    initialPageParam: 1,
  });

  const { data: category } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
        Savollar
      </label>
      <div
        onScroll={handleScroll}
        className="max-h-80 overflow-y-auto border border-gray-200 dark:border-gray-700 rounded-md   flex flex-col gap-2"
      >
        <div className="p-3 grid grid-cols-4 gap-3 items-center sticky top-0 bg-white dark:bg-gray-800">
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
          <div>
            {(filters.department || filters.level) && (
              <button
                onClick={() =>
                  setFilters((prev) => ({
                    ...prev,
                    department: "",
                    level: "",
                    title: "",
                    page: 1,
                  }))
                }
                className="text-sm bg-red-600 font-bold text-white border border-gray-200 rounded-lg px-3 py-1"
              >
                clean
              </button>
            )}
          </div>
        </div>
        <div className="p-3 flex flex-col gap-2">
          {questions?.pages.map((page, pageIndex) => (
            <Fragment key={pageIndex}>
              {page.data.map((question) => (
                <div
                  onClick={() => handleCheck(question.id)}
                  key={question.id}
                  className={`px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-md flex items-center justify-between ${
                    check.includes(question.id)
                      ? "bg-green-500/10 border-green-500"
                      : "hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
                  }`}
                >
                  <p className="text-sm">
                    {check.includes(question.id) ? (
                      <>
                        <CheckCircleOutlined />{" "}
                      </>
                    ) : null}

                    {question.question_text}
                  </p>
                  <div className="flex gap-2">
                    <AppBadge size="sm">
                      {question.category.data.title}
                    </AppBadge>
                    <AppBadge
                      size="sm"
                      variant={
                        question.level === "low"
                          ? "success"
                          : question.level === "medium"
                          ? "warning"
                          : question.level === "hard"
                          ? "danger"
                          : "default"
                      }
                    >
                      {question.level}
                    </AppBadge>
                  </div>
                </div>
              ))}
            </Fragment>
          ))}

          {isFetchingNextPage && <p>Yuklanmoqda...</p>}
        </div>
      </div>
    </div>
  );
};

export default QuestionsList;
