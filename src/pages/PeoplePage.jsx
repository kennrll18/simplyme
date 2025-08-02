import React, { useEffect, useRef, useState } from 'react';
import { Clear as ClearIcon, KeyboardArrowLeft, Search as SearchIcon } from '@mui/icons-material';
import { FormControl, InputAdornment, TextField, Box, Container } from '@mui/material';
import { useFetchContactsQuery, useSearchContactQuery } from '../store/contacts/slice';

import './PeoplePage.css';
import Header from '../components/Header';
import PeopleCard from '../components/PeopleCard';
import PeoplePageSkeleton from '../components/PeoplePageSkeleton';
import PeopleCardSkeleton from '../components/PeopleCardSkeleton';
import useTitle from '../components/useTitle';

function PeoplePage() {
  useTitle('People');
  const [showClearIcon, setShowClearIcon] = useState('none');
  const [searchText, setSearchText] = useState('');
  const [searchIsLoading, setIsSearchLoading] = useState(false);
  const [text, setText] = useState('');
  const options = { skip: text === '' };
  const { data: { contacts = [] } = {}, isLoading } = useFetchContactsQuery();
  const result = useSearchContactQuery({ search: text }, options);
  const timer = useRef(null);

  // useEffect(() => {
  //   return () => {
  //     clearTimeout(timer.current);
  //   }
  // }, [])
  // same as below
  useEffect(
    () => () => {
      clearTimeout(timer.current);
    },
    []
  );
  const handleChange = (event) => {
    setShowClearIcon(event.target.value === '' ? 'none' : 'flex');
    setSearchText(event.target.value);
    setIsSearchLoading(true);
    if (timer.current) {
      clearTimeout();
    }
    timer.current = setTimeout(() => {
      setText(event.target.value);
      setIsSearchLoading(false);
    }, 1500);

    // searchContact(event.target.value);
  };

  const handleClick = () => {
    setSearchText('');
    setText('');
    setShowClearIcon('none');
  };

  if (isLoading) return <PeoplePageSkeleton />;

  return (
    <Container className="settingsPage" component="main" maxWidth="xs">
      <Header icon={<KeyboardArrowLeft color="primary" />} title="People" />
      <Box sx={{ bgcolor: 'background.paper' }} className="settingsList">
        <FormControl sx={{ width: '95%' }}>
          <TextField
            size="medium"
            variant="standard"
            value={searchText}
            onChange={handleChange}
            InputProps={{
              disableUnderline: true,
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end" style={{ display: showClearIcon }} onClick={handleClick}>
                  <ClearIcon />
                </InputAdornment>
              ),
            }}
          />
        </FormControl>
      </Box>
      <Box style={{ overflow: 'auto' }}>
        {!searchIsLoading &&
          searchText === '' &&
          contacts.map((contact) => (
            <PeopleCard
              key={contact.qrLink}
              name={contact.name}
              username={contact.qrLink}
              userTitle={contact.subText1}
              userCompany={contact.subText2}
              addedOnDate={contact.addedOn}
            />
          ))}
        {contacts.length === 0 && <Box style={{ marginTop: '20px' }}>NO CARD FOUND</Box>}
        {searchIsLoading && (
          <>
            <PeopleCardSkeleton />
            <PeopleCardSkeleton />
            <PeopleCardSkeleton />
            <PeopleCardSkeleton />
            <PeopleCardSkeleton />
            <PeopleCardSkeleton />
          </>
        )}
        {text !== '' &&
          result.data &&
          result.data.contacts.length > 0 &&
          result.data.contacts.map((contact) => (
            <PeopleCard
              key={contact.qrLink}
              name={contact.name}
              username={contact.qrLink}
              userTitle={contact.subText1}
              userCompany={contact.subText2}
              addedOnDate={contact.addedOn}
            />
          ))}
        {text !== '' && result.data && result.data.contacts.length === 0 && result.data.contacts.length === 0 && (
          <Box style={{ marginTop: '20px' }}>NO CARD FOUND</Box>
        )}
      </Box>
    </Container>
  );
}

export default PeoplePage;
