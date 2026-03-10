import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

type PositionType = "static" | "relative" | "absolute" | "fixed" | "sticky";

export function Experimental() {
  const navigate = useNavigate();
  const [parentPosition, setParentPosition] = useState<PositionType>("static");
  const [childPosition, setChildPosition] = useState<PositionType>("static");

  const getParentStyle = (position: PositionType) => {
    const baseStyle = {
      position: position,
    } as React.CSSProperties;

    switch (position) {
      case "relative":
        return { ...baseStyle, top: "50px", left: "50px" };
      case "absolute":
        return { ...baseStyle, top: "50px", left: "50px" };
      case "fixed":
        return { ...baseStyle, top: "200px", left: "200px" };
      case "sticky":
        return { ...baseStyle, top: "50px" };
      default:
        return baseStyle;
    }
  };

  const getChildStyle = (position: PositionType) => {
    const baseStyle = {
      position: position,
    } as React.CSSProperties;

    switch (position) {
      case "relative":
        return { ...baseStyle, top: "30px", left: "30px" };
      case "absolute":
        return { ...baseStyle, top: "30px", left: "30px" };
      case "fixed":
        return { ...baseStyle, top: "300px", left: "300px" };
      case "sticky":
        return { ...baseStyle, top: "30px" };
      default:
        return baseStyle;
    }
  };

  const getPositionLabel = (position: PositionType, isParent: boolean) => {
    const style = isParent ? getParentStyle(position) : getChildStyle(position);
    const name= isParent? "parent :":"child : ";
    if (position === "static") {
      return null;
    }
    
    const top = style.top || "0";
    const left = style.left || "0";
    
    return (
      <div className="absolute text-xs font-mono text-black p-2">
        {name}<br/>
        {"{ "} Top: {top};<br />
        Left: {left}; {" }"}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#C4B5A0] p-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold text-[#4A4A4A] mb-4">
          CSS Positioning
        </h1>
        <p className="text-xl text-[#6B6B6B]">
          Experiment and read notes that teachs you everything you need to know
          about css positioning.
        </p>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between mb-8 max-w-6xl mx-auto">
        <button
          onClick={() => navigate("/")}
          className="bg-[#9B8B88] hover:bg-[#8B7B78] text-white px-12 py-6 rounded-lg shadow-lg text-2xl transition-colors"
          style={{
            clipPath:
              "polygon(10% 0%, 90% 0%, 100% 10%, 100% 90%, 90% 100%, 10% 100%, 0% 90%, 0% 10%)",
          }}
        >
          Experimental
        </button>

        <button
          onClick={() => navigate("/notes")}
          className="relative"
        >
          <div className="bg-[#9B8B88] hover:bg-[#8B7B78] text-white px-12 py-6 rounded-lg shadow-lg text-2xl transition-colors border-4 border-black">
            Notes
          </div>
          {/* Stack effect */}
          <div className="absolute inset-0 bg-[#9B8B88] rounded-lg -z-10 translate-x-1 translate-y-1 border-4 border-black"></div>
          <div className="absolute inset-0 bg-[#9B8B88] rounded-lg -z-20 translate-x-2 translate-y-2 border-4 border-black"></div>
        </button>
      </div>

      {/* Dropdowns Section */}
      <div className="max-w-6xl mx-auto mb-8 flex justify-between items-start">
        {/* Left Side - Parent Positioning */}
        <div className="flex items-center gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-lg font-semibold text-[#4A4A4A]">
              Parent box Position
            </label>
            <Select value={parentPosition} onValueChange={(val) => setParentPosition(val as PositionType)}>
              <SelectTrigger className="w-64 bg-white text-lg py-6">
                <SelectValue placeholder="Select Position" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="static">Static</SelectItem>
                <SelectItem value="relative">Relative</SelectItem>
                <SelectItem value="absolute">Absolute</SelectItem>
                <SelectItem value="fixed">Fixed</SelectItem>
                <SelectItem value="sticky">Sticky</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="w-12 h-12 bg-[#8BC34A] rounded border-2 border-black"></div>
        </div>

        {/* Right Side - Child Positioning */}
        <div className="flex items-center gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-lg font-semibold text-[#4A4A4A]">
              Child box position
            </label>
            <Select value={childPosition} onValueChange={(val) => setChildPosition(val as PositionType)}>
              <SelectTrigger className="w-64 bg-white text-lg py-6">
                <SelectValue placeholder="Select Position" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="static">Static</SelectItem>
                <SelectItem value="relative">Relative</SelectItem>
                <SelectItem value="absolute">Absolute</SelectItem>
                <SelectItem value="fixed">Fixed</SelectItem>
                <SelectItem value="sticky">Sticky</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="w-12 h-12 bg-[#FDD835] rounded border-2 border-black"></div>
        </div>
      </div>

      {/* Container for Boxes */}
      <div className="max-w-6xl mx-auto bg-[#6B5B58] rounded-lg p-8 relative min-h-[500px] border-4 border-[#4A4A4A] overflow-hidden">
        {/* Parent Box (Green) */}
        <motion.div
          layout
          transition={{ duration: 0.5, ease: "easeInOut" }}
          style={getParentStyle(parentPosition)}
          className="w-64 h-48 bg-[#8BC34A] border-4 border-black"
        >
          {getPositionLabel(parentPosition, true)}
          {/* Child Box (Yellow) */}
          <motion.div
            layout
            transition={{ duration: 0.5, ease: "easeInOut" }}
            style={getChildStyle(childPosition)}
            className="w-32 h-28 bg-[#FDD835] border-4 border-black"
          >
            {getPositionLabel(childPosition, false)}
          </motion.div>
        </motion.div>

        {/* Additional Reference Box (Gray) */}
        <div className="w-64 h-48 bg-[#E0E0E0] border-4 border-black flex items-center justify-center p-4">
          <p className="text-center text-sm font-semibold">
            Additional box
            <br />
            For reference
          </p>
        </div>
      </div>
    </div>
  );
}