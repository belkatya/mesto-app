import React from "react";

function EditProfilePopup(props) {
    const {isOpen, onClose} = props;

    return (
        <div className={`popup popup_type_profile ${isOpen ? 'popup_open' : ''}`}>
            <div className="popup__content">
            <button type="button" className="popup__close-button popup__close-button_type_profile" aria-label="закрыть" onClick={onClose}></button>
            <h2 className="popup__title">Редактировать профиль</h2>
            <form className="popup__form" name="main">
                <input type="text" className="popup__input_value_name popup__input" name="name" />
                <input type="text" className="popup__input_value_job popup__input" name="job" />
                <button type="submit" className="popup__save-button">Сохранить</button>
            </form>
            </div>
        </div>
    )
}

export default EditProfilePopup;
