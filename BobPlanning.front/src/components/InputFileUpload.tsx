import * as React from 'react';
import Button from '@mui/material/Button';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { styled } from '@mui/material/styles';
import axios from 'axios';
import MaquetteDisplay from './MaquetteDisplay';

const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});

//props
interface InputFileUploadProps {
  onFileUpload: (file: File) => void;
  uploadedFile : File | null;
  responseData: any | null;
  onResponseData: (data: any) => void;
}


export default function InputFileUpload({ promoName, onFileUpload, uploadedFile, responseData, onResponseData }: InputFileUploadProps) {
  // Charger les matières de la promo lors de l'affichage de la page
  React.useEffect(() => {
    fetchCoursesFromDB(promoName);
  }, [promoName]); // Recharge si la promo change

  const fetchCoursesFromDB = async (promo: string) => {
    try {
      const response = await axios.get(`${RACINE_FETCHER_URL}/getCourses?promo=${promo}`, {
        headers: {
          "x-access-token": getTokenFromLocalStorage() ?? "",
        },
      });

      if (response.status === 200) {
        console.log(`Matières chargées pour ${promo}:`, response.data);
        onResponseData(response.data);
      } else {
        console.error(`Erreur lors du chargement des matières pour ${promo}`);
      }
    } catch (error) {
      console.error("Erreur lors de la récupération des matières :", error);
    }
  };


  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      const formData = new FormData();
      formData.append('file', file);

      try {
        const response = await axios.post('http://localhost:3000/readMaquette', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        console.log('Uploading file successful', response.data);
        //callback
        onFileUpload(file);
        onResponseData(response.data);
      } catch (error) {
        console.error('Error uploading file : ', error);
      }
    }
  }

  const saveCoursesToDB = async (data: any, promo: string) => {
    if (!data || !data.cours) return;

    try {
      const payload = {
        courses: data.cours.map((course: any) => ({
          promo,  
          name: course.name,
          UE: course.UE,
          Semestre: course.semestre.join(','), // Convertir `[1]` en `"1"`
          Periode: JSON.stringify(course.periode), // Stocker en JSON string
          Prof: null, // Par défaut vide (sera mis à jour plus tard)
          typeSalle: "classique", // Valeur par défaut
          heure: JSON.stringify({
            total: course.heure.total ?? 0,
            totalAvecProf: course.heure.totalAvecProf ?? 0,
            coursMagistral: course.heure.coursMagistral ?? 0,
            coursInteractif: course.heure.coursInteractif ?? 0,
            td: course.heure.td ?? 0,
            tp: course.heure.tp ?? 0,
            projet: course.heure.projet ?? 0,
            elearning: course.heure.elearning ?? 0
          })
        })),
      };

      const response = await fetch(`${RACINE_FETCHER_URL}/setAllCourses`, {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
          "x-access-token": getTokenFromLocalStorage() ?? "",
        },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error('Erreur lors de l\'enregistrement des matières');
      }

      const responseData = await response.json();
      console.log("Toutes les matières ont été enregistrées avec succès.", responseData);

      fetchCoursesFromDB(promo);

    } catch (error) {
      console.error("Erreur lors de l'enregistrement des matières :", error);
    }
  };

  return (
    <div style={{ display: 'contents' }}>
      <Button
        component="label"
        role={undefined}
        variant="contained"
        tabIndex={-1}
        startIcon={<CloudUploadIcon />}
        sx={{
          backgroundColor: 'var(--secondary-color)',
          color: '#FFFFFF',
          '&:hover': {
            backgroundColor: 'var(--primary-color)',
          },
          mt: 3,
        }}
      >
        Upload file
        <VisuallyHiddenInput
          type="file"
          onChange={handleUpload}
          multiple
        />
      </Button>
      {uploadedFile && <p>Fichier importé : {uploadedFile.name}</p>}
      {responseData && <MaquetteDisplay data={responseData} />}
    </div>
  );
}
