import { useState } from 'react';

function SplitABill({ nameFriendSplitBill, changeBalance, setIdSplitBill }) {
  const [billValue, setBillValue] = useState('');
  const [expenseYou, setExpenseYou] = useState('');

  let expenseFriend = '';

  if (billValue && expenseYou) {
    expenseFriend = billValue - expenseYou;
  } else if (billValue) {
    expenseFriend = billValue;
  }

  function handleChangeYourExpense(value) {
    if (billValue > value) {
      setExpenseYou(value);
    }
  }

  function SubmitForm(formData) {
    const whoPay = formData.get('whoPay');
    changeBalance(whoPay, expenseYou, expenseFriend);
    setIdSplitBill(null);
  }

  return (
    <>
      <form
        action={SubmitForm}
        className='form-split-bill'
      >
        <h2>Розділити чек з {nameFriendSplitBill.name}</h2>

        <label>💰 Сума чеку</label>
        <input
          type='text'
          value={billValue}
          onChange={e => setBillValue(+e.target.value)}
        />

        <label>🧍‍♀️Твої витрати</label>
        <input
          type='text'
          value={expenseYou}
          onChange={e => handleChangeYourExpense(+e.target.value)}
        />

        <label htmlFor='expenseFriend'>
          👫Витрати {nameFriendSplitBill.name}
        </label>
        <input
          type='text'
          value={expenseFriend}
          disabled
        />
        <label>🤑 Хто платить за чек</label>
        <select name='whoPay'>
          <option value='user'>Я</option>
          <option value='friend'>{nameFriendSplitBill.name}</option>
        </select>
        <button
          className='button'
          type='submit'
        >
          Розділити чек
        </button>
      </form>
    </>
  );
}

export default SplitABill;
