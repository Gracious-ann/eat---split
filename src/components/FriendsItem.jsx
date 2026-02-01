function FriendsItem({ friend, IdSplitBill, setIdSplitBill }) {
  const isSelected = friend.id === IdSplitBill;

  const handleClick = () => {
    if (isSelected) {
      setIdSplitBill(null);
    } else {
      setIdSplitBill(friend.id);
    }
  };
  return (
    <li>
      <h3>{friend.name}</h3>
      <img
        src={friend.image}
        alt={friend.name}
      />
      {friend.balance < 0 && (
        <p className='green'>Ти мені винен {Math.abs(friend.balance)}$</p>
      )}
      {friend.balance > 0 && (
        <p className='red'>Я тобі винна {friend.balance}$</p>
      )}
      {friend.balance === 0 && <p>Ми з тобою квіти</p>}
      <button
        className='button'
        type='button'
        onClick={handleClick}
      >
        {isSelected ? 'Закрити' : 'Вибрати'}
      </button>
    </li>
  );
}
export default FriendsItem;
