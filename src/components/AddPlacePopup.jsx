import React from "react";

function AddPlacePopup(props) {
    const {isOpen, onClose} = props;

    return (
        <div className={`popup popup_type_new-place ${isOpen ? 'popup_open' : ''}`}>
            <div className="popup__content">
            <button type="button" className="popup__close-button popup__close-button_type_newplace" aria-label="закрыть" onClick={onClose}></button>
            <h2 className="popup__title">Новое место</h2>
            <form className="popup__form-newplace" name="main">
                <input type="text" className="popup__input_value_place popup__input" name="place" placeholder="Название" />
                <input type="text" className="popup__input_value_src popup__input" name="link" placeholder="Ссылка на картинку" />
                <button type="submit" className="popup__save-button">Создать</button>
            </form>
            </div>
        </div>
    )
}

export default AddPlacePopup;
