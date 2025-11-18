

export const CustomFullScreenLoading = () => {
    return (
        <div className="flex h-screen w-screen items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-gray-900"/>
                <span className="text-lg font-medium text-gray-700">Loading...</span>
            </div>
        </div>
    );
};
