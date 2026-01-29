import { useState } from 'react';
import '../index.css';
import AddFriend from './AddFriend';
import FriendsList from './FriendsList';

function App() {
  const initialFriends = [
    {
      id: 118836,
      name: 'Clark',
      image: 'https://i.pravatar.cc/48?u=118836',
      balance: -7,
    },
    {
      id: 933372,
      name: 'Sarah',
      image: 'https://i.pravatar.cc/48?u=933372',
      balance: 20,
    },
    {
      id: 499476,
      name: 'Anthony',
      image: 'https://i.pravatar.cc/48?u=499476',
      balance: 0,
    },
  ];

  const [friendList, setFriendList] = useState(initialFriends);
  const [showAddFriend, setShowAddFriend] = useState(false);

  function addFriendList(friend) {
    setFriendList(friends => [...friends, friend]);
    setShowAddFriend(false);
  }

  return (
    <>
      <FriendsList friends={friendList} />

      {showAddFriend && <AddFriend addNewFriend={addFriendList} />}

      {!showAddFriend && (
        <button
          className='button'
          type='button'
          onClick={() => setShowAddFriend(true)}
        >
          Додати друга
        </button>
      )}

      {showAddFriend && (
        <button
          className='button'
          type='button'
          onClick={() => setShowAddFriend(false)}
        >
          Закрити
        </button>
      )}
    </>
  );
}

export default App;
