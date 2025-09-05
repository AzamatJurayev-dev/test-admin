import { useQuery } from "@tanstack/react-query";
import { getUsers } from "./api";
import { AppText } from "../../components/ui/AppText";

const UsersPage = () => {
  const { data } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });
  console.log(data);
  return (
    <div className="flex flex-col gap-4">
      <AppText variant="header1">User List</AppText>
      <div className="col-span-full xl:col-span-6 bg-white dark:bg-gray-800 shadow-xs rounded-xl">
        <header className="px-5 py-4 border-b border-gray-100 dark:border-gray-700/60">
          <h2 className="font-semibold text-gray-800 dark:text-gray-100">
            Users
          </h2>
        </header>
        <div className="p-3">
          <div className="overflow-x-auto">
            <table className="table-auto w-full">
              <thead className="text-sm font-semibold  text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-700/50">
                <tr>
                  <th className="p-2 ">№</th>
                  <th className="p-2 ">
                    <div className="font-semibold text-left">Name</div>
                  </th>
                  <th className="p-2 ">
                    <div className="font-semibold text-left">Surname</div>
                  </th>
                  <th className="p-2 ">
                    <div className="font-semibold text-left">Fathername</div>
                  </th>
                  <th className="p-2 ">
                    <div className="font-semibold ">PhoneNumber</div>
                  </th>
                  <th className="p-2 ">
                    <div className="font-semibold text-center">Email</div>
                  </th>
                </tr>
              </thead>
              {/* Table body */}
              <tbody className="text-sm divide-y divide-gray-100 dark:divide-gray-700/60">
                {data?.map((user, index) => {
                  return (
                    <tr key={user.id}>
                      <td className="p-2  text-center">{index + 1}</td>
                      <td className="p-2 ">
                        <div className="flex items-center">
                          {/* <div className="w-10 h-10 shrink-0 mr-2 sm:mr-3">
                          <img
                            className="rounded-full"
                            src={customer.image}
                            width="40"
                            height="40"
                            alt={customer.name}
                          />
                        </div> */}
                          <div className="font-medium text-sm">
                            {user.username}
                          </div>
                        </div>
                      </td>
                      <td className="p-2 text-sm">{user.surname}</td>
                      <td className="p-2 text-sm">{user.fatherName}</td>
                      <td className="p-2 text-sm text-center">
                        {user.phoneNumber}
                      </td>
                      <td className="p-2  text-center text-sm">{user.email}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UsersPage;
