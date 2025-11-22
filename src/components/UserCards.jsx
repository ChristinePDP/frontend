const UserCards = ({ users }) => {
  return (
    <div className="w-full max-w-4xl mt-10 px-4">

      {users.length === 0 ? (
        <p className="text-center text-gray-500">Nak wala pang laman</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {users.map((user, index) => (

            <div 
              key={index} 
              className="bg-white p-4 shadow-lg rounded-lg transition-shadow"
            >
                <p className="mb-2 text-lg text-gray-800">{user.name}</p>
                <p className="mb-2 text-sm text-amber-600">{user.email}</p>
                <p className="mb-2 text-sm text-red-800">{user.password}</p>
            </div>

          ))}

        </div>
      )}
      
    </div>
  );
};

export default UserCards;