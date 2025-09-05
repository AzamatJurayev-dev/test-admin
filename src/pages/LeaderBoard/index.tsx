import { useQuery } from "@tanstack/react-query";
import { getResultsAll } from "./api";

const LeaderBoard = () => {
  const { data } = useQuery({
    queryKey: ["results"],
    queryFn: getResultsAll,
  });
  const sortedData = data?.data.sort((a, b) => b.totalPoint - a.totalPoint);
  return (
    <div className="w-full mx-auto bg-white dark:bg-gray-800 dark:text-white shadow-md rounded-2xl p-6">
      <h2 className="text-xl font-bold text-center mb-4">🏆 Leader Board</h2>
      <ul>
        {sortedData?.map((item, index) => (
          <li
            key={item.id}
            className="flex items-center justify-between py-3 border-b last:border-none dark:border-gray-700/60"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg font-semibold w-6 text-center">
                {index + 1}
              </span>
              <span className="font-medium">{item.user.data.username}</span>
            </div>
            <span className="text-gray-700 font-semibold dark:text-white">
              {item.totalPoint} pts
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LeaderBoard;
