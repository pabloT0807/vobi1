const chatButton = document.querySelector('.chatbox__button');
const chatContent = document.querySelector('.chatbox__support');
const icons = {
    isClicked: '<img src="./assets/images/icons/chatbox-icon.svg"></img>',
    isNotClicked: '<img src="./assets/images/icons/chatbox-icon.svg"></img>'
}
const chatbox = new InteractiveChatbox(chatButton, chatContent, icons);
chatbox.display();
chatbox.toggleIcon(false, chatButton);