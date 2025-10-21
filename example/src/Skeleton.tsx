import { useEffect } from "react";

const Skeleton = ({ children }: { children: React.ReactNode }) => {
  const childrenArray = Array.isArray(children) ? children : [children];
  useEffect(() => {
    console.log("Skeleton children", children);
  }, [children]);

  return (
    <div style={{ width: "100%" }}>
      {childrenArray.map((child) => (
        <div
          key={child.key}
          style={{
            width: child.props.style?.width || "100%",
            height: child.props.style?.height || 40,
            backgroundColor: "gray",
            marginBottom: 10,
            borderRadius: 4,
          }}
        ></div>
      ))}
    </div>
  );
};

export default Skeleton;
