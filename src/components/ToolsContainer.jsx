import { use } from "react";
import ToolsCard from "./ToolsCard";

const ToolsContainer = ({ data, handleCartFunctionalities }) => {
  const result = use(data);
  const toolsData = result.data;

  return (
    <>
      <div className="w-full h-fit grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-10 gap-6 px-2 lg:px-0">
        {/* product card */}
        {toolsData.map((tool) => (
          <ToolsCard handleCartFunctionalities={handleCartFunctionalities} key={tool.id} tool={tool} />
        ))}
      </div>
    </>
  );
};

export default ToolsContainer;
