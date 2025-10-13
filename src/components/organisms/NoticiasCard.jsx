import React from "react";
import { Card } from "react-bootstrap";
import ButtonL from "../molecules/ButtonL";
import CBody from '../molecules/CBody';
import { useNavigate } from "react-router-dom";

function NoticiasCard({ noticia }) {
    const navigate = useNavigate();

    return (
        <Card style={{ width: '20rem'}} className="m-2">
            <Card.Body className="d-flex flex-column p-3">
                <CBody
                titulo={noticia?.name}
                descripcion={noticia?.descripcion}
                />
                <ButtonL href={noticia.repoUrl} target="_blank" variant="secondary">
                    ver mas
                </ButtonL>
            </Card.Body>
        </Card>
        
            
    );
};

export default NoticiasCard;