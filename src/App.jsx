import { useState, useRef, useEffect } from 'react';
import { FiMenu, FiChevronDown, FiPlus, FiActivity, FiWatch, FiHeart, FiDroplet, FiBarChart2, FiUser, FiSave, FiEdit, FiX } from 'react-icons/fi';

const App = () => {
  const [showData, setShowData] = useState(false);
  const [showBracelets, setShowBracelets] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [userProfile, setUserProfile] = useState({
    age: 18,
    weight: 70,
    height: 175,
    name: "Federuco Santini"
  });
  const [tempProfile, setTempProfile] = useState({ ...userProfile });

  const profileRef = useRef(null);
  const braceletsRef = useRef(null);

  const substancesData = [
    {
      name: "Glucosio",
      ph: "7.0",
      concentration: "0.01-0.02 mg/ml",
      status: "Normale",
      color: "green",
      icon: <FiActivity className="text-xl" />
    },
    {
      name: "Acido lattico",
      ph: "3.86",
      concentration: "90-450 μg/ml",
      status: "Elevato",
      color: "yellow",
      icon: <FiBarChart2 className="text-xl" />
    },
    {
      name: "Ammoniaca",
      ph: "7.0-7.5",
      concentration: "0.0017-0.17 mg/ml",
      status: "Normale",
      color: "green",
      icon: <FiDroplet className="text-xl" />
    },
    {
      name: "Adrenalina",
      ph: "2.8-3.3",
      concentration: "0.0001-0.0005 μg/ml",
      status: "Normale",
      color: "green",
      icon: <FiHeart className="text-xl" />
    },
    
    {
      name: "Idrogeno",
      ph: "4.5-6.5",
      concentration: "10¹⁴-10¹⁶ ioni/ml",
      status: "Normale",
      color: "green",
      icon: <FiDroplet className="text-xl" />
    },
    {
      name: "Bicarbonato",
      ph: "8.3",
      concentration: "1-5 mmol/L",
      status: "Normale",
      color: "green",
      icon: <FiBarChart2 className="text-xl" />
    }
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
      if (braceletsRef.current && !braceletsRef.current.contains(event.target)) {
        setShowBracelets(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSaveProfile = () => {
    setUserProfile({ ...tempProfile });
    setIsEditing(false);
    setShowProfile(false);
  };

  const handleCancelEdit = () => {
    setTempProfile({ ...userProfile });
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-teal-100 font-sans overflow-hidden">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg py-3 px-4 flex items-center justify-between">
        <div className="flex items-center">
          <button className="p-2 rounded-full hover:bg-emerald-700 transition-colors text-white text-xl">
            <FiMenu />
          </button>
        </div>
        
        <div className="relative" ref={braceletsRef}>
          <div 
            className="flex items-center justify-center font-semibold text-lg cursor-pointer hover:bg-emerald-700 px-3 py-2 rounded-lg transition-colors"
            onClick={() => setShowBracelets(!showBracelets)}
          >
            <FiWatch className="mr-2" />
            Freddy's Bracelet
            <FiChevronDown className={`ml-2 transform transition-transform ${showBracelets ? 'rotate-180' : ''}`} />
          </div>
          
          {showBracelets && (
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-white rounded-lg shadow-lg border border-emerald-200 z-50 w-52">
              <div className="py-2">
                <a href="#" className="block px-4 py-3 text-emerald-800 hover:bg-emerald-50 transition-colors">
                  Braccialetto mamma
                </a>
                <a href="#" className="block px-4 py-3 text-emerald-800 hover:bg-emerald-50 transition-colors">
                  Braccialetto papa
                </a>
                <a href="#" className="block px-4 py-3 text-emerald-600 font-semibold hover:bg-emerald-50 transition-colors flex items-center">
                  <FiPlus className="mr-2" />
                  Aggiungi braccialetto
                </a>
              </div>
            </div>
          )}
        </div>
        
        <div className="relative" ref={profileRef}>
          <button 
            className="p-2 rounded-full hover:bg-emerald-700 transition-colors text-white" 
            onClick={() => setShowProfile(!showProfile)}
          >
            <FiUser className="text-xl" />
          </button>
          
          {showProfile && (
            <div className="absolute top-full right-0 mt-2 bg-white rounded-lg shadow-lg border border-emerald-200 z-50 w-80">
              <div className="p-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-emerald-800 flex items-center">
                    <FiUser className="mr-2" />
                    Profilo Utente
                  </h3>
                  <button 
                    className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                    onClick={() => setShowProfile(false)}
                  >
                    <FiX />
                  </button>
                </div>
                
                {isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-emerald-700 mb-1">
                        Nome
                      </label>
                      <input 
                        type="text" 
                        className="w-full px-3 py-2 border border-emerald-300 rounded-lg bg-emerald-50 text-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500" 
                        value={tempProfile.name}
                        onChange={(e) => setTempProfile({...tempProfile, name: e.target.value})}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-emerald-700 mb-1">
                        Età
                      </label>
                      <input 
                        type="number" 
                        className="w-full px-3 py-2 border border-emerald-300 rounded-lg bg-emerald-50 text-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500" 
                        value={tempProfile.age}
                        onChange={(e) => setTempProfile({...tempProfile, age: parseInt(e.target.value) || 0})}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-emerald-700 mb-1">
                        Peso (kg)
                      </label>
                      <input 
                        type="number" 
                        className="w-full px-3 py-2 border border-emerald-300 rounded-lg bg-emerald-50 text-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500" 
                        value={tempProfile.weight}
                        onChange={(e) => setTempProfile({...tempProfile, weight: parseInt(e.target.value) || 0})}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-emerald-700 mb-1">
                        Altezza (cm)
                      </label>
                      <input 
                        type="number" 
                        className="w-full px-3 py-2 border border-emerald-300 rounded-lg bg-emerald-50 text-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500" 
                        value={tempProfile.height}
                        onChange={(e) => setTempProfile({...tempProfile, height: parseInt(e.target.value) || 0})}
                      />
                    </div>
                    
                    <div className="flex justify-between mt-4 space-x-2">
                      <button 
                        className="px-4 py-2 text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors flex-1" 
                        onClick={handleCancelEdit}
                      >
                        Annulla
                      </button>
                      <button 
                        className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors flex items-center justify-center flex-1" 
                        onClick={handleSaveProfile}
                      >
                        <FiSave className="mr-2" />
                        Salva
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b border-emerald-100">
                      <span className="text-emerald-700 font-medium">Nome:</span>
                      <span className="text-emerald-800">{userProfile.name}</span>
                    </div>
                    
                    <div className="flex justify-between items-center py-2 border-b border-emerald-100">
                      <span className="text-emerald-700 font-medium">Età:</span>
                      <span className="text-emerald-800">{userProfile.age} anni</span>
                    </div>
                    
                    <div className="flex justify-between items-center py-2 border-b border-emerald-100">
                      <span className="text-emerald-700 font-medium">Peso:</span>
                      <span className="text-emerald-800">{userProfile.weight} kg</span>
                    </div>
                    
                    <div className="flex justify-between items-center py-2 border-b border-emerald-100">
                      <span className="text-emerald-700 font-medium">Altezza:</span>
                      <span className="text-emerald-800">{userProfile.height} cm</span>
                    </div>
                    
                    <div className="flex justify-between items-center py-2">
                      <span className="text-emerald-700 font-medium">BMI:</span>
                      <span className="text-emerald-800">
                        {(userProfile.weight / ((userProfile.height / 100) ** 2)).toFixed(1)}
                      </span>
                    </div>
                    
                    <button 
                      className="w-full px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors flex items-center justify-center mt-4"
                      onClick={() => setIsEditing(true)}
                    >
                      <FiEdit className="mr-2" />
                      Modifica Profilo
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col items-center p-4 pt-6 h-[calc(100vh-80px)]">
        <div className="bg-white p-6 rounded-3xl shadow-xl w-full max-w-md text-center border border-emerald-100 mb-5">
          <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center text-white text-3xl shadow-lg">
            <FiActivity />
          </div>
          
          <h2 className="text-xl font-bold text-emerald-800 mb-2">Monitoraggio Sostanze</h2>
          <p className="text-emerald-600 text-sm mb-5">Analisi in tempo reale delle sostanze corporee</p>
          
          <button 
            onClick={() => setShowData(!showData)}
            className="w-full px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-full shadow-lg transition-all transform hover:scale-105 text-base font-medium"
          >
            {showData ? 'Nascondi Dati' : 'Analizza Sostanze'}
          </button>
        </div>

        {showData && (
          <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-emerald-100 overflow-hidden">
            <div className="sticky top-0 bg-white z-10 p-4 border-b border-emerald-100">
              <h2 className="text-xl font-bold text-emerald-800 text-center">Dati Sostanze Corporee</h2>
            </div>
            
            <div className="p-4 overflow-y-auto max-h-[40vh]">
              <div className="space-y-3 flex flex-col items-center justify-center">
                {substancesData.map((substance, index) => (
                  <div key={index} className="bg-emerald-50 p-3 rounded-xl border border-emerald-100">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mr-2">
                          {substance.icon}
                        </div>
                        <h3 className="font-bold text-emerald-800">{substance.name}</h3>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        substance.color === 'green' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {substance.status}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="text-emerald-700">
                        <span className="font-medium">pH:</span> {substance.ph}
                      </div>
                      <div className="text-emerald-700">
                        <span className="font-medium">Concentrazione:</span> {substance.concentration}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="p-4 border-t border-emerald-100 text-center bg-emerald-50">
              <div className="text-emerald-700 text-xs">Ultima analisi: oggi alle {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;