import s from "../css/components/MsgBox.module.css";

export function DialogBox({title, message, ok=false, closeCB}) {
  return (
    <div className={s.container}>
      <div className={s.box}>

        <div className={s.XContainer}>
          <button type="button" onClick={closeCB}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x preview-icon"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
        
        {ok ?
          <img src="https://cdn-icons-png.flaticon.com/512/7518/7518748.png" alt="success-caution" /> :
          <img src="https://png.pngtree.com/png-clipart/20230105/original/pngtree-wrong-icon-png-image_8873319.png" alt="caution" />
        }
        <h2 style={{color: ok ? "#00910d" : "red"}}>{title}</h2>
        <p>{message}</p>
        
        <button className={s.submitBtn} type="button" onClick={closeCB}>Okay</button>
        
      </div>
    </div>
  );
}
