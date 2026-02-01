import { useState } from 'react';
import '../index.css';
import AddFriend from './AddFriend';
import FriendsList from './FriendsList';
import SplitABill from './SplitABill';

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
  const [IdSplitBill, setIdSplitBill] = useState('');
  // const [selectedFriend, setSelectedFriend] = useState(null);

  function addFriendList(friend) {
    setFriendList(friends => [...friends, friend]);
    setShowAddFriend(false);
  }

  const friendSplitBill = friendList.find(friend => friend.id === IdSplitBill);

  function changeBalance(whoPay, expenseYou, expenseFriend) {
    console.log(IdSplitBill);
    if (whoPay === 'user') {
      setFriendList(friends =>
        friends.map(friend => {
          if (IdSplitBill === friend.id) {
            return {
              ...friend,
              balance: friend.balance - expenseFriend,
            };
          } else return friend;
        }),
      );
    } else if (whoPay === 'friend') {
      setFriendList(friends =>
        friends.map(friend => {
          if (IdSplitBill === friend.id) {
            return {
              ...friend,
              balance: friend.balance + expenseYou,
            };
          } else return friend;
        }),
      );
    }
  }

  return (
    <div className='app'>
      <div className='sidebar'>
        <FriendsList
          friends={friendList}
          IdSplitBill={IdSplitBill}
          setIdSplitBill={setIdSplitBill}
        />
        {showAddFriend && (
          <AddFriend
            addNewFriend={addFriendList}
            buttonAdd={setShowAddFriend}
          />
        )}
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
      </div>
      {friendSplitBill && (
        <SplitABill
          nameFriendSplitBill={friendSplitBill}
          changeBalance={changeBalance}
          setIdSplitBill={setIdSplitBill}
        />
      )}
    </div>
  );
}

export default App;
