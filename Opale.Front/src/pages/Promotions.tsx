// src/pages/Promotions.tsx
import React, { useEffect } from 'react'
import icPlus from '../assets/ic-plus.png'

import PromoEditDialog from '../components/promotions/PromoEditDialog.jsx'
import PromoAdjustDialog from '../components/promotions/PromoAdjustDialog.jsx'

import CycleCard from '../components/promotions/cycles/CycleCard'

import CycleCreateDialog from '../components/promotions/CycleCreateDialog'


import {
    usePromotionCycles,
    usePromotionEditing,
    usePromotionConstraints,
    usePromotionAdjustPopup,
} from '../hooks/promotions'

export default function Promotions() {
    const {
        cycles,
        setCycles,
        loading,
        error,
        isCreateModalOpen,
        openCreateModal,
        closeCreateModal,
        createCycleWithPromotions,
        removeCycle,
        renameCycle,
        removePromotion,
    } = usePromotionCycles()

    const {
        editingPromo,
        setEditingPromo,
        openEditPromotion,
        closeEditPromotion,
        handleEditFieldChange,
        handleSavePromotion,
        addGroup,
        removeGroup,
        handleGroupChange,
        addSpecialty,
        removeSpecialty,
        handleSpecialtyChange,
        hasChanges: promoHasChanges,
    } = usePromotionEditing(cycles, setCycles)

    const {
        adjustPopup,
        handleStudentsBlur,
        handleAdjustValidate,
        toggleAdjustGroups,
        toggleAdjustSpecialties,
    } = usePromotionAdjustPopup(editingPromo, setEditingPromo)

    const {
        handleAddConstraint,
        handleRemoveConstraint,
        handleUpdateConstraintRange,
    } = usePromotionConstraints(editingPromo, setEditingPromo)
    useEffect(() => {console.log(cycles)}, [cycles] )
    return (
        <div className="promos">
            <div className="promos-header">
                <h2 className="page-title">Promotions</h2>
                {loading && <div className="loading-indicator">Chargement...</div>}
                {error && <div className="error-message">{error}</div>}
            </div>

            <div className="promos-grid">
                {cycles.map((cycle) => (
                    <CycleCard
                        key={cycle.id}
                        cycle={cycle}
                        renameCycle={renameCycle}
                        removeCycle={removeCycle}
                        openEditPromotion={openEditPromotion}
                        removePromotion={removePromotion}
                    />
                ))}

                {/* Carte "Ajouter un cycle" */}
                <button
                    type="button"
                    className="card add-cycle-card"
                    onClick={openCreateModal}
                    aria-label="Ajouter un cycle"
                    title="Ajouter un cycle"
                >
                    <img src={icPlus} alt=""/>
                </button>
            </div>

            {/* Modale d’édition */}
            {editingPromo && (
                <PromoEditDialog
                    editingPromo={editingPromo}
                    hasChanges={promoHasChanges}
                    onSubmit={handleSavePromotion}
                    onClose={closeEditPromotion}
                    onFieldChange={handleEditFieldChange}
                    onGroupChange={handleGroupChange}
                    onAddGroup={addGroup}
                    onRemoveGroup={removeGroup}
                    onSpecialtyChange={handleSpecialtyChange}
                    onAddSpecialty={addSpecialty}
                    onRemoveSpecialty={removeSpecialty}
                    onStudentsBlur={handleStudentsBlur}
                    constraints={editingPromo.constraints}
                    onAddConstraint={handleAddConstraint}
                    onRemoveConstraint={handleRemoveConstraint}
                    onUpdateConstraintRange={handleUpdateConstraintRange}
                />
            )}

            {/* Pop-up d’ajustement */}
            {adjustPopup.open && (
                <PromoAdjustDialog
                    adjustPopup={adjustPopup}
                    onToggleGroups={toggleAdjustGroups}
                    onToggleSpecialties={toggleAdjustSpecialties}
                    onValidate={handleAdjustValidate}
                />
            )}

            {/* Modal de création de cycle */}
            <CycleCreateDialog
                isOpen={isCreateModalOpen}
                onSubmit={createCycleWithPromotions}
                onClose={closeCreateModal}
            />
        </div>
    )
}
