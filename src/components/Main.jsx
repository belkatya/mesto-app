import React from "react";
import avatar from '../image/Avatar.png'

function Main(props) {
    const {onEditProfile, onAddPlace} = props;

    return (
        <main className="main">

            <section className="profile">
            <div className="profile__info">
                <img className="profile__image" src={avatar} alt="фото аватара" />
                <div className="profile__name">
                <div className="profile__name-family">
                    <h1 className="profile__full-name">Жак-Ив Кусто</h1>
                    <button type="button" className="profile__edit-button" aria-label="редактировать" onClick={onEditProfile}></button>
                </div>
                <p className="profile__profession">Исследователь океана</p>
                </div>
            </div>
            <button type="button" className="profile__add-button" aria-label="добавить место" onClick={onAddPlace}></button>
            </section>

            <section className="elements">
            <div className="elements__item">
            <button type="button" className="elements__basket" aria-label="удалить"></button>
            <img className="elements__image" src="https://pictures.s3.yandex.net/frontend-developer/cards-compressed/arkhyz.jpg" alt="Архыз" />
            <div className="elements__item-bottom">
                <h2 className="elements__title">Архыз</h2>
                <button type="button" className="elements__heart" aria-label="нравится"></button>
            </div>
            </div><div className="elements__item">
            <button type="button" className="elements__basket" aria-label="удалить"></button>
            <img className="elements__image" src="https://pictures.s3.yandex.net/frontend-developer/cards-compressed/chelyabinsk-oblast.jpg" alt="Челябинская область" />
            <div className="elements__item-bottom">
                <h2 className="elements__title">Челябинская область</h2>
                <button type="button" className="elements__heart" aria-label="нравится"></button>
            </div>
            </div><div className="elements__item">
            <button type="button" className="elements__basket" aria-label="удалить"></button>
            <img className="elements__image" src="https://pictures.s3.yandex.net/frontend-developer/cards-compressed/ivanovo.jpg" alt="Иваново" />
            <div className="elements__item-bottom">
                <h2 className="elements__title">Иваново</h2>
                <button type="button" className="elements__heart" aria-label="нравится"></button>
            </div>
            </div><div className="elements__item">
            <button type="button" className="elements__basket" aria-label="удалить"></button>
            <img className="elements__image" src="https://pictures.s3.yandex.net/frontend-developer/cards-compressed/kamchatka.jpg" alt="Камчатка" />
            <div className="elements__item-bottom">
                <h2 className="elements__title">Камчатка</h2>
                <button type="button" className="elements__heart" aria-label="нравится"></button>
            </div>
            </div><div className="elements__item">
            <button type="button" className="elements__basket" aria-label="удалить"></button>
            <img className="elements__image" src="https://pictures.s3.yandex.net/frontend-developer/cards-compressed/kholmogorsky-rayon.jpg" alt="Холмогорский район" />
            <div className="elements__item-bottom">
                <h2 className="elements__title">Холмогорский район</h2>
                <button type="button" className="elements__heart" aria-label="нравится"></button>
            </div>
            </div><div className="elements__item">
            <button type="button" className="elements__basket" aria-label="удалить"></button>
            <img className="elements__image" src="https://pictures.s3.yandex.net/frontend-developer/cards-compressed/baikal.jpg" alt="Байкал" />
            <div className="elements__item-bottom">
                <h2 className="elements__title">Байкал</h2>
                <button type="button" className="elements__heart" aria-label="нравится"></button>
            </div>
            </div></section>

        </main>
    )
}

export default Main;