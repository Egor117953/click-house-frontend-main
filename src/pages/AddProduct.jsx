import { useState, useEffect } from 'react';
import axios from 'axios';

const AddProduct = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [price, setPrice] = useState('');
    const [image, setImage] = useState(null);
    const [message, setMessage] = useState('');
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await axios.get('http://localhost:4000/api/categories');
                console.log('Категории, полученные с сервера:', response.data); 
                setCategories(response.data);
                setLoading(false);
            } catch (error) {
                console.error('Ошибка при получении категорий:', error);
                setMessage('Ошибка: Не удалось загрузить категории.');
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');

        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('category_id', categoryId);
        formData.append('price', price);
        if (image) {
            formData.append('image', image);
        }

        try {
            const response = await axios.post('http://localhost:4000/api/products/add', formData, {

                headers: {
                    'Content-Type': 'multipart/form-data',
                },
                withCredentials: true,
            });

            setMessage(response.data.message);
            setTitle('');
            setDescription('');
            setCategoryId('');
            setPrice('');
            setImage(null);
            document.getElementById('file-input').value = null;
        } catch (error) {
            console.error('Ошибка при добавлении товара:', error);
            setMessage(`Ошибка: ${error.response?.data?.message || 'Неизвестная ошибка'}`);
        }
    };

    if (loading) {
        return <div className="p-5 max-w-2xl mx-auto text-center text-gray-700">Загрузка категорий...</div>;
    }

    return (
        <div className="p-5 max-w-2xl mx-auto bg-white rounded-xl shadow-md space-y-4 my-8">
            <h2 className="text-2xl font-bold text-gray-900 text-center">Добавить новый товар</h2>
            {message && (
                <p className={`text-center font-medium ${message.startsWith('Ошибка') ? 'text-red-500' : 'text-green-500'}`}>
                    {message}
                </p>
            )}
            <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
                <input
                    type="text"
                    placeholder="Название товара"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                    type="text"
                    placeholder="Описание товара"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                    className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    required
                    className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="" disabled>Выберите категорию</option>
                    {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                            {cat.title}
                        </option>
                    ))}
                </select>

                <input
                    type="number"
                    placeholder="Цена"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                    className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                    type="file"
                    id="file-input"
                    onChange={(e) => setImage(e.target.files[0])}
                    required
                    className="p-3 border border-gray-300 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
                <button
                    type="submit"
                    className="p-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors duration-200"
                >
                    Добавить товар
                </button>
            </form>
        </div>
    );
};

export default AddProduct;