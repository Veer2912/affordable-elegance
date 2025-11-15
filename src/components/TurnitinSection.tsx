import { FileText, Users, Globe, AlertTriangle } from "lucide-react";
import vguLogo from "@/assets/vgu-logo.png";

const TurnitinSection = () => {
  return (
    <section className="py-24 px-4 bg-white relative overflow-hidden">
      {/* Decorative hexagons in corners */}
      <div className="absolute top-0 left-0 w-32 h-32 opacity-20">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-pink-200">
          <polygon points="50 1 95 25 95 75 50 99 5 75 5 25" />
        </svg>
      </div>
      <div className="absolute top-0 right-0 w-32 h-32 opacity-20">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-pink-200">
          <polygon points="50 1 95 25 95 75 50 99 5 75 5 25" />
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 w-32 h-32 opacity-20">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-pink-200">
          <polygon points="50 1 95 25 95 75 50 99 5 75 5 25" />
        </svg>
      </div>
      <div className="absolute bottom-0 right-0 w-32 h-32 opacity-20">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-pink-200">
          <polygon points="50 1 95 25 95 75 50 99 5 75 5 25" />
        </svg>
      </div>

      {/* VGU Logo top right */}
      <div className="absolute top-8 right-8">
        <img 
          src={vguLogo} 
          alt="VGU Jaipur" 
          className="h-20 w-20 rounded-full"
        />
      </div>

      <div className="max-w-4xl mx-auto relative">
        {/* Title */}
        <h2 className="text-2xl font-bold text-red-600 text-center mb-8">
          Turnitin Plagiarism Report of Research paper/Report/Synopsis submitted
        </h2>

        {/* Turnitin Report Box */}
        <div className="bg-white border-2 border-gray-300 rounded-lg p-8 shadow-lg">
          {/* Page Header */}
          <div className="border-b pb-4 mb-6">
            <p className="text-sm text-gray-600">Page 2 of 8 – Integrity Overview</p>
          </div>

          {/* Overall Similarity */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-2">
              <div className="text-5xl font-bold text-blue-600">12%</div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800">Overall Similarity</h3>
                <p className="text-sm text-gray-600">Similarity score reflects all matches to sources</p>
              </div>
            </div>
          </div>

          {/* Match Groups */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Match Groups</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-blue-500" />
                <span className="text-gray-700">Internet Sources</span>
                <span className="ml-auto font-semibold text-blue-600">8%</span>
              </div>
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-green-500" />
                <span className="text-gray-700">Publications</span>
                <span className="ml-auto font-semibold text-green-600">3%</span>
              </div>
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-purple-500" />
                <span className="text-gray-700">Student Papers</span>
                <span className="ml-auto font-semibold text-purple-600">1%</span>
              </div>
            </div>
          </div>

          {/* Top Sources */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Top Sources</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-blue-600 underline">researchgate.net</span>
                <span className="font-semibold">4%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-600 underline">scholar.google.com</span>
                <span className="font-semibold">3%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-600 underline">arxiv.org</span>
                <span className="font-semibold">2%</span>
              </div>
            </div>
          </div>

          {/* Integrity Flags */}
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-yellow-500" />
              Integrity Flags
            </h4>
            <p className="text-sm text-gray-600">No integrity issues detected</p>
          </div>

          {/* Info Box */}
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
            <p className="text-sm text-blue-900">
              <strong>Note:</strong> This similarity report indicates that 12% of the submitted content matches existing sources. 
              Review flagged sections to ensure proper citations and paraphrasing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TurnitinSection;
