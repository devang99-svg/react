import { useEffect, useState } from "react";

export default function GitHub() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("https://api.github.com/users/octocat")
      .then((res) => res.json())
      .then((user) => setData(user));
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">GitHub Profile</h2>
      {data ? (
        <div className="bg-white shadow-md rounded-lg p-4 max-w-sm">
          <img src={data.avatar_url} alt="avatar" className="w-24 h-24 rounded-full mx-auto" />
          <h3 className="text-xl font-bold mt-2 text-center">{data.name}</h3>
          <p className="text-center">{data.bio}</p>
          <p className="text-center text-sm text-gray-600">Followers: {data.followers}</p>
          <a
            href={data.html_url}
            target="_blank"
            rel="noreferrer"
            className="block text-center mt-2 text-blue-600 hover:underline"
          >
            Visit GitHub Profile
          </a>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}
