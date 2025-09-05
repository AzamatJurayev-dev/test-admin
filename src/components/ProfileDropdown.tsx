import { Dropdown, type MenuProps } from "antd";
import { ArrowDawnIcon } from "../icons";
import { LogoutOutlined } from "@ant-design/icons";

const ProfileDropdown = () => {
  const profileItems: MenuProps["items"] = [
    {
      key: "profile",
      label: (
        <div className="w-80 flex gap-3 items-center my-3 ">
          <div className="w-10 h-10 border p-[1px] border-[#3ABAAA] border-solid rounded-full">
            <div className="w-full h-full bg-zinc-400 rounded-full">
              <img src="" alt="" />
            </div>
          </div>
          <div className="">
            <h1>Алимов Азиз Рахматович</h1>
            <p>Admin</p>
          </div>
        </div>
      ),
    },
    {
      key: "",
      label: <hr className="text-[#E9E9E9] m-0 p-0 hover:bg-none" />,
    },
    {
      key: "logout",
      label: (
        <div className="w-80 flex gap-3 items-center cursor-pointer  py-2">
          <LogoutOutlined />
          <p>Выйти из системы</p>
        </div>
      ),
    },
  ];
  return (
    <div>
      <Dropdown menu={{ items: profileItems }} trigger={["click"]}>
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="size-10 border p-[1px] border-[#3ABAAA] border-solid rounded-full">
            <div className="size-9 bg-zinc-400 rounded-full"></div>
          </div>
          <ArrowDawnIcon className="w-3 h-3 shrink-0 ml-1 fill-current text-gray-500 dark:text-white" />
        </div>
      </Dropdown>
    </div>
  );
};

export default ProfileDropdown;
