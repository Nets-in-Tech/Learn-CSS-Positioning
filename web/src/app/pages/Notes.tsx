import { useNavigate } from "react-router";

export function Notes() {
  const navigate = useNavigate();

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

      {/* Notes Content */}
      <div className="max-w-6xl mx-auto bg-[#6B5B58] rounded-lg p-12 border-4 border-[#4A4A4A]">
        <div className="space-y-8 text-white">
          <div className="flex gap-6">
            <div className="flex-shrink-0 mt-2">
              <div className="w-4 h-4 bg-black rounded-full"></div>
            </div>
            <p className="text-xl leading-relaxed">
              From the start you need to remember there is margin on the body, and the two boxes
              are parent and child, while the other one is just extra div, so
              that you can see what is happening over all, and how much the
              effect is.
            </p>
          </div>

          <div className="flex gap-6">
            <div className="flex-shrink-0 mt-2">
              <div className="w-4 h-4 bg-black rounded-full"></div>
            </div>
            <p className="text-xl leading-relaxed">
              If both the parent and child are static, or no positioning is
              given which makes the default positioning static, then they have
              normal flow; One after another if they aren't parent and child.
            </p>
          </div>

          <div className="flex gap-6">
            <div className="flex-shrink-0 mt-2">
              <div className="w-4 h-4 bg-black rounded-full"></div>
            </div>
            <p className="text-xl leading-relaxed">
              The child only has eyes for its parent, as long as its not
              absolute. When it is absolute its not about the parent, but about
              any near thing, whether the parent or not, that is positioned other
              than 'static'.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
