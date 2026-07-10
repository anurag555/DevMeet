const Loading = () => {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#071226] flex items-center justify-center">

      <div className="bg-[#0f172a] border border-slate-700 rounded-3xl p-10 flex flex-col items-center gap-5 shadow-xl">

        <span className="loading loading-spinner loading-lg text-blue-500"></span>

        <div className="text-center">
          <h2 className="text-xl font-semibold text-white">
            Loading Profile
          </h2>

          <p className="text-slate-400 text-sm mt-2">
            Fetching developer data...
          </p>
        </div>

      </div>

    </div>
  );
};

export default Loading;