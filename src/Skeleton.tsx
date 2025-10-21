import React, { useEffect, useRef, useState } from "react";

interface SkeletonProps {
  children: React.ReactNode;
  loading?: boolean;
  animation?: "pulse" | "wave" | "none";
  baseColor?: string;
  highlightColor?: string;
}

interface ElementInfo {
  width: number;
  height: number;
  className?: string;
  style?: React.CSSProperties;
  borderRadius?: string;
  margin?: string;
  padding?: string;
}

const Skeleton: React.FC<SkeletonProps> = ({
  children,
  loading = true,
  animation = "pulse",
  baseColor = "#e0e0e0",
  highlightColor = "#f0f0f0",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [elementInfo, setElementInfo] = useState<ElementInfo[]>([]);

  // Function to analyze children and extract visual properties
  const analyzeChildren = (children: React.ReactNode): ElementInfo[] => {
    const info: ElementInfo[] = [];

    React.Children.forEach(children, (child) => {
      if (React.isValidElement(child)) {
        const element = child as React.ReactElement<any>;
        const props = element.props as any;

        // Extract dimensions from style prop
        const style = props.style || {};
        const width =
          typeof style.width === "number"
            ? style.width
            : typeof style.width === "string"
            ? parseInt(style.width) || 100
            : 100;
        const height =
          typeof style.height === "number"
            ? style.height
            : typeof style.height === "string"
            ? parseInt(style.height) || 20
            : 20;

        info.push({
          width,
          height,
          className: props.className,
          style: props.style,
          borderRadius: style.borderRadius || "4px",
          margin: style.margin || "0",
          padding: style.padding || "0",
        });
      }
    });

    return info;
  };

  // Function to get computed styles from DOM elements
  const getComputedElementInfo = (): ElementInfo[] => {
    if (!containerRef.current) return [];

    const info: ElementInfo[] = [];
    const children = containerRef.current.children;

    for (let i = 0; i < children.length; i++) {
      const child = children[i] as HTMLElement;
      const computedStyle = window.getComputedStyle(child);

      info.push({
        width: child.offsetWidth,
        height: child.offsetHeight,
        className: child.className,
        style: {
          borderRadius: computedStyle.borderRadius,
          margin: computedStyle.margin,
          padding: computedStyle.padding,
        },
      });
    }

    return info;
  };

  useEffect(() => {
    if (loading) {
      // First, analyze from props
      const initialInfo = analyzeChildren(children);
      setElementInfo(initialInfo);

      // Then, get actual computed dimensions after render
      const timer = setTimeout(() => {
        const computedInfo = getComputedElementInfo();
        if (computedInfo.length > 0) {
          setElementInfo(computedInfo);
        }
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [children, loading]);

  // Generate skeleton animation styles
  const getAnimationStyles = (): React.CSSProperties => {
    const baseStyles: React.CSSProperties = {
      backgroundColor: baseColor,
      backgroundSize: "200% 100%",
      backgroundRepeat: "no-repeat",
    };

    switch (animation) {
      case "pulse":
        return {
          ...baseStyles,
          animation: "skeleton-pulse 1.5s ease-in-out infinite",
        };
      case "wave":
        return {
          ...baseStyles,
          background: `linear-gradient(90deg, ${baseColor} 25%, ${highlightColor} 50%, ${baseColor} 75%)`,
          animation: "skeleton-wave 1.5s linear infinite",
        };
      default:
        return baseStyles;
    }
  };

  if (!loading) {
    return <>{children}</>;
  }

  return (
    <>
      <div ref={containerRef} style={{ display: "none" }}>
        {children}
      </div>
      <div style={{ width: "100%" }}>
        {elementInfo.map((info, index) => (
          <div
            key={index}
            className={`skeleton-item ${info.className || ""}`}
            style={{
              width: info.width,
              height: info.height,
              borderRadius: info.borderRadius,
              margin: info.margin,
              padding: info.padding,
              ...getAnimationStyles(),
            }}
          />
        ))}
        <style>{`
          @keyframes skeleton-pulse {
            0%,
            100% {
              opacity: 1;
            }
            50% {
              opacity: 0.5;
            }
          }

          @keyframes skeleton-wave {
            0% {
              background-position: -200% 0;
            }
            100% {
              background-position: 200% 0;
            }
          }

          .skeleton-item {
            display: block;
            margin-bottom: 8px;
          }
        `}</style>
      </div>
    </>
  );
};

export default Skeleton;
